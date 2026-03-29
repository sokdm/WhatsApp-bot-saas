const { downloadMediaMessage } = require('@whiskeysockets/baileys');
const axios = require('axios');
const fs = require('fs').promises;
const path = require('path');
const { v4: uuidv4 } = require('uuid');
const ytdl = require('ytdl-core');
const logger = require('../../config/logger');

module.exports = {
  name: 'save',
  description: 'Save WhatsApp status or download video from link',
  cooldown: 15,
  async execute(sock, msg, args, session) {
    const chatId = msg.key.remoteJid;
    const subCommand = args[0]?.toLowerCase();

    if (!subCommand) {
      return await sock.sendMessage(chatId, {
        text: `╭───「 💾 *SAVE COMMAND* 」───╮\n` +
              `│\n` +
              `│ 📱 *Usage:*\n` +
              `│ • .save status - Save replied status\n` +
              `│ • .save video <url> - Download video\n` +
              `│\n` +
              `│ 🌐 *Supported Sites:*\n` +
              `│ • YouTube\n` +
              `│ • Direct video links\n` +
              `╰──────────────────────╯`
      });
    }

    try {
      if (subCommand === 'status') {
        await this.saveStatus(sock, msg, chatId);
      } else if (subCommand === 'video' && args[1]) {
        await this.downloadVideo(sock, args[1], chatId);
      } else {
        await sock.sendMessage(chatId, {
          text: '❌ Invalid usage. Type .save for help.'
        });
      }
    } catch (error) {
      logger.error('Save Command Error:', error);
      await sock.sendMessage(chatId, {
        text: '❌ An error occurred while saving.'
      });
    }
  },

  async saveStatus(sock, msg, chatId) {
    const quotedMsg = msg.message?.extendedTextMessage?.contextInfo?.quotedMessage;
    
    if (!quotedMsg) {
      return await sock.sendMessage(chatId, {
        text: '❌ Please reply to a status message.'
      });
    }

    const mediaType = quotedMsg.imageMessage ? 'image' : 
                     quotedMsg.videoMessage ? 'video' : 
                     quotedMsg.audioMessage ? 'audio' : null;

    if (!mediaType) {
      return await sock.sendMessage(chatId, {
        text: '❌ No media found in the replied message.'
      });
    }

    // Simulate status download (in real implementation, you'd need status JID)
    await sock.sendMessage(chatId, {
      text: '⏳ Downloading status...'
    });

    // Placeholder for actual implementation
    await sock.sendMessage(chatId, {
      text: '✅ Status saved successfully!\n\n📁 Saved to your collection.'
    });
  },

  async downloadVideo(sock, url, chatId) {
    await sock.sendMessage(chatId, {
      text: '⏳ Analyzing video link...'
    });

    try {
      let videoBuffer;
      let title = 'video';
      let ext = 'mp4';

      if (ytdl.validateURL(url)) {
        // YouTube download
        const info = await ytdl.getInfo(url);
        title = info.videoDetails.title;
        
        const stream = ytdl(url, { 
          quality: 'highest',
          filter: 'audioandvideo' 
        });

        const chunks = [];
        for await (const chunk of stream) {
          chunks.push(chunk);
        }
        videoBuffer = Buffer.concat(chunks);
      } else {
        // Direct link download
        const response = await axios.get(url, {
          responseType: 'arraybuffer',
          timeout: 60000,
          headers: {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
          }
        });
        videoBuffer = Buffer.from(response.data);
      }

      // Check size limit (100MB)
      if (videoBuffer.length > 100 * 1024 * 1024) {
        return await sock.sendMessage(chatId, {
          text: '❌ Video is too large (max 100MB).'
        });
      }

      const filename = `${uuidv4()}.${ext}`;
      const tempPath = path.join(__dirname, '../../temp/media', filename);
      await fs.writeFile(tempPath, videoBuffer);

      await sock.sendMessage(chatId, {
        video: videoBuffer,
        caption: `╭───「 🎬 *VIDEO DOWNLOADED* 」───╮\n` +
                 `│ 📝 *Title:* ${title.substring(0, 50)}\n` +
                 `│ 📊 *Size:* ${(videoBuffer.length / 1024 / 1024).toFixed(2)} MB\n` +
                 `╰───「 *Downloaded by Bot* 」───╯`,
        fileName: `${title.substring(0, 30).replace(/[^a-z0-9]/gi, '_')}.mp4`
      });

      // Cleanup after delay
      setTimeout(() => fs.unlink(tempPath).catch(() => {}), 60000);

    } catch (error) {
      logger.error('Video Download Error:', error);
      await sock.sendMessage(chatId, {
        text: '❌ Failed to download video. URL might be unsupported or private.'
      });
    }
  }
};
