const ai = require('../utils/ai');
const { User } = require('../models');
const logger = require('../config/logger');

class AIHandler {
  constructor() {
    this.contexts = new Map(); // Store conversation contexts
    this.maxContext = 10;
  }

  async handle(sock, msg, user) {
    try {
      const chatId = msg.key.remoteJid;
      const messageText = msg.message?.conversation || 
                         msg.message?.extendedTextMessage?.text || '';

      if (!messageText) return;

      // Get or create context
      if (!this.contexts.has(chatId)) {
        this.contexts.set(chatId, []);
      }

      const context = this.contexts.get(chatId);
      
      // Generate AI response
      const response = await ai.smartReply(messageText, context, user.aiSettings?.personality);

      // Update context
      context.push({ role: 'user', content: messageText });
      context.push({ role: 'assistant', content: response });
      
      if (context.length > this.maxContext * 2) {
        context.splice(0, 2);
      }

      // Send response with delay for natural feel
      await new Promise(resolve => setTimeout(resolve, user.aiSettings?.responseDelay || 1000));

      await sock.sendMessage(chatId, { text: response });

    } catch (error) {
      logger.error('AI Handler Error:', error);
    }
  }

  clearContext(chatId) {
    this.contexts.delete(chatId);
  }
}

module.exports = AIHandler;
