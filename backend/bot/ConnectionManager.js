const { 
  default: makeWASocket, 
  DisconnectReason, 
  useMultiFileAuthState,
  fetchLatestBaileysVersion,
  Browsers
} = require('@whiskeysockets/baileys');
const { Boom } = require('@hapi/boom');
const path = require('path');
const fs = require('fs').promises;
const { Session, User, Log } = require('../models');
const logger = require('../config/logger');
const CommandHandler = require('./CommandHandler');
const AIHandler = require('./AIHandler');
const WelcomeService = require('./WelcomeService');
const EventEmitter = require('events');

class ConnectionManager extends EventEmitter {
  constructor() {
    super();
    this.sessions = new Map();
    this.commandHandler = new CommandHandler();
    this.aiHandler = new AIHandler();
    this.sessionsDir = path.join(__dirname, '../sessions');
    this.welcomeSent = new Set();
  }

  async init() {
    await fs.mkdir(this.sessionsDir, { recursive: true });
    await this.restoreSessions();
  }

  async createSession(phoneNumber, serverId = 'server-1') {
    const sessionId = `${serverId}_${phoneNumber}`;
    
    if (this.sessions.has(sessionId)) {
      return { success: false, error: 'Session already exists' };
    }

    const sessionPath = path.join(this.sessionsDir, sessionId);
    
    try {
      const { state, saveCreds } = await useMultiFileAuthState(sessionPath);
      const { version } = await fetchLatestBaileysVersion();

      // Simple logger that works
      const baileysLogger = {
        level: 'silent',
        trace: () => {},
        debug: () => {},
        info: () => {},
        warn: (...args) => console.log('[BAILEYS WARN]', ...args),
        error: (...args) => console.log('[BAILEYS ERROR]', ...args),
        fatal: (...args) => console.log('[BAILEYS FATAL]', ...args),
        child: () => baileysLogger
      };

      const sock = makeWASocket({
        version,
        logger: baileysLogger,
        printQRInTerminal: false,
        auth: state,
        browser: Browsers.macOS('Desktop'),
        generateHighQualityLinkPreview: true,
        syncFullHistory: false,
        markOnlineOnConnect: false,
        defaultQueryTimeoutMs: 60000,
        connectTimeoutMs: 60000,
        keepAliveIntervalMs: 30000,
        retryRequestDelayMs: 1000,
        maxMsgRetryCount: 5,
        msgRetryCounterMap: new Map(),
        shouldIgnoreJid: () => false,
        getMessage: async () => undefined
      });

      this.sessions.set(sessionId, {
        socket: sock,
        phoneNumber,
        serverId,
        status: 'connecting',
        pairingCode: null,
        saveCreds
      });

      // Wait for connection to be ready
      await new Promise((resolve, reject) => {
        const timeout = setTimeout(() => {
          reject(new Error('Connection timeout'));
        }, 30000);

        sock.ev.on('connection.update', (update) => {
          const { connection, qr } = update;
          
          if (connection === 'open') {
            clearTimeout(timeout);
            resolve();
          }
          
          if (update.isNewLogin) {
            clearTimeout(timeout);
            resolve();
          }
        });
      });

      // Now request pairing code
      if (!sock.authState.creds.registered) {
        try {
          // Format phone number properly
          const formattedNumber = phoneNumber.replace(/\D/g, '');
          
          const code = await sock.requestPairingCode(formattedNumber);
          
          this.sessions.get(sessionId).pairingCode = code;
          
          await Session.findOneAndUpdate(
            { phoneNumber, serverId },
            {
              phoneNumber,
              serverId,
              pairingCode: code,
              status: 'connecting',
              socketConfig: { version: version.join('.'), browser: 'macOS' }
            },
            { upsert: true, new: true }
          );

          this.setupSocketListeners(sessionId, sock, saveCreds);

          return { 
            success: true, 
            pairingCode: code,
            message: 'Pairing code generated successfully'
          };
        } catch (pairingError) {
          // Clean up on error
          await sock.end();
          this.sessions.delete(sessionId);
          
          logger.error('Pairing code error:', pairingError);
          return { 
            success: false, 
            error: 'Failed to generate pairing code. WhatsApp may be blocking this connection. Error: ' + pairingError.message 
          };
        }
      }

      this.setupSocketListeners(sessionId, sock, saveCreds);
      return { success: true, message: 'Session restored' };

    } catch (error) {
      logger.error('Create session error:', error);
      return { 
        success: false, 
        error: 'Connection failed: ' + error.message 
      };
    }
  }

  setupSocketListeners(sessionId, sock, saveCreds) {
    const session = this.sessions.get(sessionId);

    sock.ev.on('creds.update', saveCreds);

    sock.ev.on('connection.update', async (update) => {
      const { connection, lastDisconnect } = update;

      if (connection === 'close') {
        const statusCode = lastDisconnect?.error?.output?.statusCode;
        const shouldReconnect = statusCode !== DisconnectReason.loggedOut;
        
        session.status = 'disconnected';
        
        await Session.findOneAndUpdate(
          { phoneNumber: session.phoneNumber, serverId: session.serverId },
          { status: 'disconnected', isActive: false }
        );

        if (shouldReconnect) {
          logger.info(`Reconnecting ${session.phoneNumber}...`);
          setTimeout(() => this.createSession(session.phoneNumber, session.serverId), 5000);
        } else {
          this.sessions.delete(sessionId);
        }
      } else if (connection === 'open') {
        session.status = 'connected';
        
        await Session.findOneAndUpdate(
          { phoneNumber: session.phoneNumber, serverId: session.serverId },
          { status: 'connected', isActive: true, lastPing: new Date() }
        );

        if (!this.welcomeSent.has(sessionId)) {
          const user = await User.findOne({ phoneNumber: session.phoneNumber });
          const userName = user?.name || session.phoneNumber;
          
          setTimeout(() => {
            WelcomeService.sendWelcome(sock, session.phoneNumber + '@s.whatsapp.net', userName);
            this.welcomeSent.add(sessionId);
          }, 3000);
        }

        this.emit('sessionConnected', { 
          phoneNumber: session.phoneNumber, 
          serverId: session.serverId 
        });
      }
    });

    sock.ev.on('messages.upsert', async (m) => {
      if (m.type === 'notify') {
        for (const msg of m.messages) {
          if (!msg.key.fromMe) {
            await this.handleMessage(sessionId, msg);
          }
        }
      }
    });
  }

  async handleMessage(sessionId, msg) {
    const session = this.sessions.get(sessionId);
    if (!session || session.status !== 'connected') return;

    const messageText = msg.message?.conversation || 
                       msg.message?.extendedTextMessage?.text || 
                       msg.message?.imageMessage?.caption || '';

    const isCommand = messageText.startsWith('.');
    const isGroup = msg.key.remoteJid.endsWith('@g.us');

    if (isCommand) {
      await this.commandHandler.handle(session.socket, msg, session);
      return;
    }

    const user = await User.findOne({ phoneNumber: session.phoneNumber });
    if (user && user.autoReply && !isGroup) {
      await this.aiHandler.handle(session.socket, msg, user);
    }
  }

  async restoreSessions() {
    const activeSessions = await Session.find({ isActive: true });
    
    for (const session of activeSessions) {
      try {
        await this.createSession(session.phoneNumber, session.serverId);
        logger.info(`Restored session: ${session.phoneNumber}`);
      } catch (error) {
        logger.error(`Failed to restore session ${session.phoneNumber}:`, error);
      }
    }
  }

  async stopSession(phoneNumber, serverId) {
    const sessionId = `${serverId}_${phoneNumber}`;
    const session = this.sessions.get(sessionId);
    
    if (session) {
      await session.socket.logout();
      this.sessions.delete(sessionId);
      this.welcomeSent.delete(sessionId);
    }

    await Session.findOneAndUpdate(
      { phoneNumber, serverId },
      { status: 'disconnected', isActive: false }
    );

    return { success: true, message: 'Session stopped' };
  }

  getSessionStatus(phoneNumber, serverId) {
    const sessionId = `${serverId}_${phoneNumber}`;
    const session = this.sessions.get(sessionId);
    return session ? {
      status: session.status,
      pairingCode: session.pairingCode,
      connected: session.status === 'connected'
    } : null;
  }

  getAllSessions() {
    return Array.from(this.sessions.entries()).map(([id, session]) => ({
      id,
      phoneNumber: session.phoneNumber,
      serverId: session.serverId,
      status: session.status
    }));
  }
}

module.exports = new ConnectionManager();
