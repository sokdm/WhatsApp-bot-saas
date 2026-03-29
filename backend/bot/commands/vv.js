const { downloadMediaMessage } = require('@whiskeysockets/baileys');
const fs = require('fs').promises;
const path = require('path');
const { v4: uuidv4 } = require('uuid');
const logger = require('../../config/logger');

module.exports = {
  name: 'vv',
  description: 'Convert view-once media to normal media',
  cooldown: 5,
  async execute(sock, msg, args, session) {
    const chatId = msg.key.remoteJid;
    
    // Check if replying to a message
    const quotedMsg = msg.message?.extendedTextMessage?.contextInfo?.quotedMessage;
    
    if (!quotedMsg) {
      return await sock.sendMessage(chatId, {
        text: '❌ Please reply to a view-once message with .vv'
      });
    }

    // Check if it's view-once
    const isViewOnce = quotedMsg.imageMessage?.viewOnce || 
                      quotedMsg.videoMessage?.viewOnce ||
                      quotedMsg.audioMessage?.viewOnce;

    if (!isViewOnce) {
      return await sock.sendMessage(chatId, {
        text: '⚠️ The replied message is not a view-once media.'
      });
    }

    try {
      // Download the media
      const messageForDownload = {
        key: {
          remoteJid: chatId,
          id: msg.message.extendedTextMessage.contextInfo.stanzaId,
          participant: msg.message.extendedTextMessage.contextInfo.participant
        },
        message: quotedMsg
      };

      const buffer = await downloadMediaMessage(
        messageForDownload,
        'buffer',
        {},
        {
          logger: logger.child({ module: 'download' }),
          reuploadRequest: sock.updateMediaMessage
        }
      );

      if (!buffer) {
        return await sock.sendMessage(chatId, {
          text: '❌ Failed to download media.'
        });
      }

      // Determine media type
      const mediaType = quotedMsg.imageMessage ? 'image' : 
                       quotedMsg.videoMessage ? 'video' : 
                       quotedMsg.audioMessage ? 'audio' : 'document';

      const mimetype = quotedMsg[`${mediaType}Message`]?.mimetype || 'application/octet-stream';
      const caption = quotedMsg[`${mediaType}Message`]?.caption || '';
      const filename = `${uuidv4()}.${mimetype.split('/')[1] || 'bin'}`;

      // Save temporarily
      const tempPath = path.join(__dirname, '../../temp/media', filename);
      await fs.writeFile(tempPath, buffer);

      // Prepare message options
      const messageOptions = {
        caption: `╭───「 🔓 *VIEW ONCE UNLOCKED* 」───╮\n` +
                 `│ 📁 *Type:* ${mediaType.toUpperCase()}\n` +
                 `│ 📊 *Size:* ${(buffer.length / 1024).toFixed(2)} KB\n` +
                 `│ 📝 *Original:* ${caption || 'No caption'}\n` +
                 `╰───「 *Converted by Bot* 」───╯`,
        ...(mediaType === 'audio' && { mimetype, ptt: quotedMsg.audioMessage?.ptt })
      };

      // Send based on type
      const jid = chatId;
      
      if (mediaType === 'image') {
        await sock.sendMessage(jid, {
          image: buffer,
          ...messageOptions
        });
      } else if (mediaType === 'video') {
        await sock.sendMessage(jid, {
          video: buffer,
          ...messageOptions
        });
      } else if (mediaType === 'audio') {
        await sock.sendMessage(jid, {
          audio: buffer,
          ...messageOptions
        });
      } else {
        await sock.sendMessage(jid, {
          document: buffer,
          mimetype,
          fileName: filename,
          ...messageOptions
        });
      }

      // Cleanup
      await fs.unlink(tempPath).catch(() => {});

    } catch (error) {
      logger.error('VV Command Error:', error);
      await sock.sendMessage(chatId, {
        text: '❌ Failed to convert view-once media.'
      });
    }
  }
};
