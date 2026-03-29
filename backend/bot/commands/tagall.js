module.exports = {
  name: 'tagall',
  description: 'Tag all group members',
  cooldown: 10,
  async execute(sock, msg, args, session) {
    const chatId = msg.key.remoteJid;
    
    if (!chatId.endsWith('@g.us')) {
      return await sock.sendMessage(chatId, {
        text: '❌ This command can only be used in groups!'
      });
    }

    try {
      const groupMetadata = await sock.groupMetadata(chatId);
      const participants = groupMetadata.participants;
      
      if (participants.length === 0) {
        return await sock.sendMessage(chatId, {
          text: '👥 No members found in this group.'
        });
      }

      // Create mentions array
      const mentions = participants.map(p => p.id);
      
      // Create formatted message with horizontal layout
      let text = `╭───「 📢 *GROUP BROADCAST* 」───╮\n`;
      text += `│\n`;
      text += `│ 👤 *Total Members:* ${participants.length}\n`;
      text += `│ 📝 *Message:* ${args.join(' ') || 'Everyone, please check this!'}\n`;
      text += `│\n`;
      text += `│ 🔥 *Mentions:*\n`;
      
      // Horizontal layout with emojis
      const tags = participants.map((p, i) => {
        const emojis = ['👤', '👥', '🧑', '👨', '👩', '🎭', '🎪', '🎯', '🎲', '🎸'];
        const emoji = emojis[i % emojis.length];
        return `${emoji} @${p.id.split('@')[0]}`;
      }).join(' ┃ ');

      text += `│ ${tags}\n`;
      text += `│\n`;
      text += `╰───「 *Powered by Bot SaaS* 」───╯`;

      await sock.sendMessage(chatId, {
        text: text,
        mentions: mentions
      });

    } catch (error) {
      await sock.sendMessage(chatId, {
        text: '❌ Failed to tag all members. Make sure I\'m an admin!'
      });
    }
  }
};
