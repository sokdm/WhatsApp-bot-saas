const CommandRegistry = require('./CommandRegistry');
const logger = require('../config/logger');
const { Log } = require('../models');
const WelcomeService = require('./WelcomeService');

// Import all commands
const GeneralCommands = require('./commands/categories/GeneralCommands');
const GroupCommands = require('./commands/categories/GroupCommands');
const MediaCommands = require('./commands/categories/MediaCommands');
const FunCommands = require('./commands/categories/FunCommands');
const UtilityCommands = require('./commands/categories/UtilityCommands');
const AICommands = require('./commands/categories/AICommands');
const DownloadCommands = require('./commands/categories/DownloadCommands');
const SearchCommands = require('./commands/categories/SearchCommands');
const ConverterCommands = require('./commands/categories/ConverterCommands');
const StickerCommands = require('./commands/categories/StickerCommands');
const GameCommands = require('./commands/categories/GameCommands');
const InfoCommands = require('./commands/categories/InfoCommands');
const AdminBotCommands = require('./commands/categories/AdminBotCommands');

class CommandHandler {
  constructor() {
    this.cooldowns = new Map();
    this.prefix = '.';
    this.loadAllCommands();
  }

  loadAllCommands() {
    // Load all command categories
    const allCommands = [
      ...GeneralCommands,
      ...GroupCommands,
      ...MediaCommands,
      ...FunCommands,
      ...UtilityCommands,
      ...AICommands,
      ...DownloadCommands,
      ...SearchCommands,
      ...ConverterCommands,
      ...StickerCommands,
      ...GameCommands,
      ...InfoCommands,
      ...AdminBotCommands
    ];

    allCommands.forEach(cmd => CommandRegistry.register(cmd));
    logger.info(`Loaded ${allCommands.length} commands`);
  }

  async handle(sock, msg, session) {
    const messageText = msg.message?.conversation || 
                       msg.message?.extendedTextMessage?.text || '';
    
    if (!messageText.startsWith(this.prefix)) return;

    const args = messageText.slice(this.prefix.length).trim().split(/ +/);
    const commandName = args.shift().toLowerCase();

    // Special handling for help command with arguments
    if (commandName === 'help' && args.length > 0) {
      const helpCmd = args[0].toLowerCase();
      const detailedHelp = CommandRegistry.getDetailedHelp(helpCmd);
      if (detailedHelp) {
        await sock.sendMessage(msg.key.remoteJid, { text: detailedHelp });
        return;
      }
    }

    const command = CommandRegistry.get(commandName);
    if (!command) {
      await sock.sendMessage(msg.key.remoteJid, {
        text: `❌ Unknown command: *${commandName}*\n\nType *.menu* to see all commands.`
      });
      return;
    }

    // Cooldown check
    const cooldownKey = `${session.phoneNumber}_${command.name}`;
    const now = Date.now();
    const cooldownAmount = (command.cooldown || 3) * 1000;

    if (this.cooldowns.has(cooldownKey)) {
      const expirationTime = this.cooldowns.get(cooldownKey) + cooldownAmount;
      if (now < expirationTime) {
        const timeLeft = (expirationTime - now) / 1000;
        await sock.sendMessage(msg.key.remoteJid, {
          text: `⏳ Please wait *${timeLeft.toFixed(1)}s* before using *.${command.name}* again.`
        });
        return;
      }
    }

    this.cooldowns.set(cooldownKey, now);
    setTimeout(() => this.cooldowns.delete(cooldownKey), cooldownAmount);

    // Group-only check
    if (command.groupOnly && !msg.key.remoteJid.endsWith('@g.us')) {
      await sock.sendMessage(msg.key.remoteJid, {
        text: '❌ This command can only be used in groups!'
      });
      return;
    }

    // Admin-only check
    if (command.adminOnly && !msg.key.remoteJid.endsWith('@g.us')) {
      await sock.sendMessage(msg.key.remoteJid, {
        text: '❌ This command requires admin privileges!'
      });
      return;
    }

    try {
      await command.execute(sock, msg, args, session);
      
      await Log.create({
        type: 'command',
        category: 'usage',
        message: `Command used: ${command.name}`,
        phoneNumber: session.phoneNumber,
        metadata: { command: command.name, args }
      });
    } catch (error) {
      logger.error(`Command error (${command.name}):`, error);
      await sock.sendMessage(msg.key.remoteJid, {
        text: '❌ An error occurred while executing this command.'
      });
    }
  }
}

module.exports = CommandHandler;
