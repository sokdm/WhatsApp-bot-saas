const ConnectionManager = require('../bot/ConnectionManager');
const { Session, User, Server, Log } = require('../models');
const logger = require('../config/logger');

class WhatsAppService {
  constructor() {
    this.manager = ConnectionManager;
  }

  async initialize() {
    await this.manager.init();
    logger.info('WhatsApp Service initialized');
  }

  async connectUser(phoneNumber, countryCode, serverId) {
    try {
      // Check if server is locked
      const server = await Server.findOne({ serverId });
      if (server?.isLocked) {
        return {
          success: false,
          error: 'Server is currently locked. Please try again later.'
        };
      }

      // Format phone number
      const fullNumber = `${countryCode}${phoneNumber.replace(/\D/g, '')}`;

      // Check existing user
      let user = await User.findOne({ phoneNumber: fullNumber });
      
      if (!user) {
        user = await User.create({
          phoneNumber: fullNumber,
          countryCode,
          server: serverId
        });
      }

      if (user.isBanned) {
        return { success: false, error: 'Account has been banned' };
      }

      // Create or get session
      const result = await this.manager.createSession(fullNumber, serverId);
      
      if (result.success) {
        // Update server stats
        await Server.findOneAndUpdate(
          { serverId },
          { $inc: { currentUsers: 1, totalSessions: 1 } }
        );
      }

      return result;

    } catch (error) {
      logger.error('Connect User Error:', error);
      return { success: false, error: error.message };
    }
  }

  async disconnectUser(phoneNumber, serverId) {
    return await this.manager.stopSession(phoneNumber, serverId);
  }

  async getUserStatus(phoneNumber, serverId) {
    return this.manager.getSessionStatus(phoneNumber, serverId);
  }

  async broadcastMessage(serverId, message) {
    const sessions = this.manager.getAllSessions().filter(s => s.serverId === serverId);
    
    for (const session of sessions) {
      // Implementation for broadcasting
    }
  }

  getStats() {
    const sessions = this.manager.getAllSessions();
    return {
      totalSessions: sessions.length,
      activeSessions: sessions.filter(s => s.status === 'connected').length,
      servers: [...new Set(sessions.map(s => s.serverId))]
    };
  }
}

module.exports = new WhatsAppService();
