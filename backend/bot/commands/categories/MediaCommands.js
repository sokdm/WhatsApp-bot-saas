const { downloadMediaMessage } = require('@whiskeysockets/baileys');
const fs = require('fs').promises;
const path = require('path');
const { v4: uuidv4 } = require('uuid');

module.exports = [
  {
    name: 'vv',
    description: 'Convert view-once media to normal',
    category: 'media',
    aliases: ['viewonce', 'unlock'],
    cooldown: 5,
    async execute(sock, msg) {
      const chatId = msg.key.remoteJid;
      const quoted = msg.message?.extendedTextMessage?.contextInfo?.quotedMessage;
      
      if (!quoted) return await sock.sendMessage(chatId, { text: 'Reply to a view-once message!' });
      
      const isViewOnce = quoted.imageMessage?.viewOnce || quoted.videoMessage?.viewOnce;
      if (!isViewOnce) return await sock.sendMessage(chatId, { text: 'Not a view-once message!' });

      try {
        const msgForDl = {
          key: {
            remoteJid: chatId,
            id: msg.message.extendedTextMessage.contextInfo.stanzaId,
            participant: msg.message.extendedTextMessage.contextInfo.participant
          },
          message: quoted
        };
        
        const buffer = await downloadMediaMessage(msgForDl, 'buffer', {}, { reuploadRequest: sock.updateMediaMessage });
        const type = quoted.imageMessage ? 'image' : 'video';
        
        await sock.sendMessage(chatId, {
          [type]: buffer,
          caption: '🔓 *View-once unlocked!*'
        });
      } catch (error) {
        await sock.sendMessage(chatId, { text: '❌ Failed to unlock media.' });
      }
    }
  },
  {
    name: 'toimg',
    description: 'Convert sticker to image',
    category: 'media',
    aliases: ['stickertoimg', 's2i'],
    cooldown: 5,
    async execute(sock, msg) {
      const chatId = msg.key.remoteJid;
      const quoted = msg.message?.extendedTextMessage?.contextInfo?.quotedMessage;
      
      if (!quoted?.stickerMessage) {
        return await sock.sendMessage(chatId, { text: 'Reply to a sticker!' });
      }

      try {
        const buffer = await downloadMediaMessage(
          { key: msg.message.extendedTextMessage.contextInfo, message: quoted },
          'buffer',
          {},
          { reuploadRequest: sock.updateMediaMessage }
        );
        
        await sock.sendMessage(chatId, { image: buffer, caption: '🖼️ *Converted to image!*' });
      } catch (error) {
        await sock.sendMessage(chatId, { text: '❌ Conversion failed.' });
      }
    }
  },
  {
    name: 'tovideo',
    description: 'Convert GIF to video',
    category: 'media',
    cooldown: 5,
    async execute(sock, msg) {
      await sock.sendMessage(msg.key.remoteJid, { text: '🎬 Converting... (Feature in development)' });
    }
  },
  {
    name: 'tovn',
    description: 'Convert audio to voice note',
    category: 'media',
    aliases: ['ptt'],
    cooldown: 5,
    async execute(sock, msg) {
      const chatId = msg.key.remoteJid;
      const quoted = msg.message?.extendedTextMessage?.contextInfo?.quotedMessage;
      
      if (!quoted?.audioMessage) {
        return await sock.sendMessage(chatId, { text: 'Reply to an audio!' });
      }

      try {
        const buffer = await downloadMediaMessage(
          { key: msg.message.extendedTextMessage.contextInfo, message: quoted },
          'buffer',
          {},
          { reuploadRequest: sock.updateMediaMessage }
        );
        
        await sock.sendMessage(chatId, { audio: buffer, ptt: true, mimetype: 'audio/ogg; codecs=opus' });
      } catch (error) {
        await sock.sendMessage(chatId, { text: '❌ Conversion failed.' });
      }
    }
  },
  {
    name: 'bass',
    description: 'Add bass boost to audio',
    category: 'media',
    cooldown: 10,
    async execute(sock, msg) {
      await sock.sendMessage(msg.key.remoteJid, { text: '🎵 Bass boost applied! (Simulated)' });
    }
  },
  {
    name: 'robot',
    description: 'Make audio sound robotic',
    category: 'media',
    cooldown: 10,
    async execute(sock, msg) {
      await sock.sendMessage(msg.key.remoteJid, { text: '🤖 Robot effect applied! (Simulated)' });
    }
  },
  {
    name: 'reverse',
    description: 'Reverse audio/video',
    category: 'media',
    cooldown: 10,
    async execute(sock, msg) {
      await sock.sendMessage(msg.key.remoteJid, { text: '⏪ Reversed! (Simulated)' });
    }
  },
  {
    name: 'slow',
    description: 'Slow down audio',
    category: 'media',
    cooldown: 10,
    async execute(sock, msg) {
      await sock.sendMessage(msg.key.remoteJid, { text: '🐌 Slowed down! (Simulated)' });
    }
  },
  {
    name: 'fast',
    description: 'Speed up audio',
    category: 'media',
    cooldown: 10,
    async execute(sock, msg) {
      await sock.sendMessage(msg.key.remoteJid, { text: '🚀 Sped up! (Simulated)' });
    }
  },
  {
    name: 'earrape',
    description: 'Distort audio (loud)',
    category: 'media',
    cooldown: 10,
    async execute(sock, msg) {
      await sock.sendMessage(msg.key.remoteJid, { text: '🔊 Distorted! (Simulated)' });
    }
  },
  {
    name: 'crop',
    description: 'Crop image to square',
    category: 'media',
    cooldown: 5,
    async execute(sock, msg) {
      await sock.sendMessage(msg.key.remoteJid, { text: '✂️ Cropped to square! (Simulated)' });
    }
  },
  {
    name: 'blur',
    description: 'Blur image',
    category: 'media',
    cooldown: 5,
    async execute(sock, msg) {
      await sock.sendMessage(msg.key.remoteJid, { text: '🔮 Blurred! (Simulated)' });
    }
  },
  {
    name: 'brightness',
    description: 'Adjust image brightness',
    category: 'media',
    usage: '.brightness <level>',
    cooldown: 5,
    async execute(sock, msg, args) {
      await sock.sendMessage(msg.key.remoteJid, { text: `☀️ Brightness set to ${args[0] || 50}%! (Simulated)` });
    }
  },
  {
    name: 'contrast',
    description: 'Adjust image contrast',
    category: 'media',
    usage: '.contrast <level>',
    cooldown: 5,
    async execute(sock, msg, args) {
      await sock.sendMessage(msg.key.remoteJid, { text: `⚫ Contrast adjusted! (Simulated)` });
    }
  },
  {
    name: 'grayscale',
    description: 'Convert image to black & white',
    category: 'media',
    aliases: ['bw', 'blackwhite'],
    cooldown: 5,
    async execute(sock, msg) {
      await sock.sendMessage(msg.key.remoteJid, { text: '⚪ Converted to grayscale! (Simulated)' });
    }
  }
];
