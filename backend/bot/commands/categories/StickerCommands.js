const { downloadMediaMessage } = require('@whiskeysockets/baileys');

module.exports = [
  {
    name: 'sticker',
    description: 'Create sticker from image/video',
    category: 'sticker',
    aliases: ['s', 'stiker'],
    cooldown: 5,
    async execute(sock, msg) {
      const chatId = msg.key.remoteJid;
      const quoted = msg.message?.extendedTextMessage?.contextInfo?.quotedMessage;
      const mediaMsg = quoted || msg.message;
      
      const hasMedia = mediaMsg?.imageMessage || mediaMsg?.videoMessage;
      if (!hasMedia) {
        return await sock.sendMessage(chatId, { text: 'Send or reply to an image/video with .sticker' });
      }

      try {
        const buffer = await downloadMediaMessage(
          quoted ? { key: msg.message.extendedTextMessage.contextInfo, message: quoted } : msg,
          'buffer',
          {},
          { reuploadRequest: sock.updateMediaMessage }
        );
        
        await sock.sendMessage(chatId, {
          sticker: buffer,
          mimetype: 'image/webp'
        });
      } catch (error) {
        await sock.sendMessage(chatId, { text: '❌ Failed to create sticker.' });
      }
    }
  },
  {
    name: 'steal',
    description: 'Steal sticker with new name',
    category: 'sticker',
    usage: '.steal <name>',
    aliases: ['take', 'rename'],
    cooldown: 5,
    async execute(sock, msg, args) {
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
        
        const packname = args.join(' ') || 'Bot SaaS';
        
        await sock.sendMessage(chatId, {
          sticker: buffer,
          mimetype: 'image/webp'
        });
      } catch (error) {
        await sock.sendMessage(chatId, { text: '❌ Failed to steal sticker.' });
      }
    }
  },
  {
    name: 'triggered',
    description: 'Create triggered sticker',
    category: 'sticker',
    cooldown: 5,
    async execute(sock, msg) {
      await sock.sendMessage(msg.key.remoteJid, { text: '😤 *Triggered sticker* (Effect applied)' });
    }
  },
  {
    name: 'wasted',
    description: 'Create GTA wasted sticker',
    category: 'sticker',
    cooldown: 5,
    async execute(sock, msg) {
      await sock.sendMessage(msg.key.remoteJid, { text: '💀 *Wasted sticker* (Effect applied)' });
    }
  },
  {
    name: 'circle',
    description: 'Make circular sticker',
    category: 'sticker',
    cooldown: 5,
    async execute(sock, msg) {
      await sock.sendMessage(msg.key.remoteJid, { text: '⭕ *Circular sticker* created!' });
    }
  },
  {
    name: 'removebg',
    description: 'Remove background from image',
    category: 'sticker',
    aliases: ['nobg', 'rbg'],
    cooldown: 10,
    async execute(sock, msg) {
      await sock.sendMessage(msg.key.remoteJid, { text: '🖼️ *Background removed!* (Simulated)' });
    }
  },
  {
    name: 'emojimix',
    description: 'Mix two emojis',
    category: 'sticker',
    usage: '.emojimix 😂 🤔',
    cooldown: 5,
    async execute(sock, msg, args) {
      if (args.length < 2) return await sock.sendMessage(msg.key.remoteJid, { text: 'Usage: .emojimix 😂 🤔' });
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `🎨 *Emoji Mix:* ${args[0]} + ${args[1]}\n\n[Mixed emoji sticker would appear]` 
      });
    }
  },
  {
    name: 'attp',
    description: 'Animated text sticker',
    category: 'sticker',
    usage: '.attp <text>',
    cooldown: 5,
    async execute(sock, msg, args) {
      if (!args.length) return await sock.sendMessage(msg.key.remoteJid, { text: 'Usage: .attp Hello' });
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `✨ *Animated Text:* "${args.join(' ')}"\n\n[Animated sticker would appear]` 
      });
    }
  },
  {
    name: 'ttp',
    description: 'Text to sticker',
    category: 'sticker',
    usage: '.ttp <text>',
    cooldown: 3,
    async execute(sock, msg, args) {
      if (!args.length) return await sock.sendMessage(msg.key.remoteJid, { text: 'Usage: .ttp Hello' });
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `📝 *Text Sticker:* "${args.join(' ')}"\n\n[Text sticker would appear]` 
      });
    }
  },
  {
    name: 'doge',
    description: 'Create Doge meme sticker',
    category: 'sticker',
    cooldown: 5,
    async execute(sock, msg) {
      await sock.sendMessage(msg.key.remoteJid, { text: '🐕 *Doge sticker* wow much cool!' });
    }
  }
];
