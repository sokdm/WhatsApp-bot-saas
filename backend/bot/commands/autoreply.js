const { User } = require('../../models');

module.exports = {
  name: 'autoreply',
  description: 'Toggle AI auto-reply on/off',
  cooldown: 5,
  async execute(sock, msg, args, session) {
    const chatId = msg.key.remoteJid;
    const action = args[0]?.toLowerCase();

    if (!['on', 'off'].includes(action)) {
      return await sock.sendMessage(chatId, {
        text: `╭───「 🤖 *AUTO-REPLY SETTINGS* 」───╮\n` +
              `│\n` +
              `│ 📱 *Current Status:* ${session.autoReply ? '✅ ON' : '❌ OFF'}\n` +
              `│\n` +
              `│ 📝 *Usage:*\n` +
              `│ • .autoreply on - Enable AI responses\n` +
              `│ • .autoreply off - Disable AI responses\n` +
              `│\n` +
              `│ 💡 When enabled, AI will respond to\n` +
              `│    messages when you're unavailable.\n` +
              `╰──────────────────────╯`
      });
    }

    try {
      const user = await User.findOne({ phoneNumber: session.phoneNumber });
      
      if (user) {
        user.autoReply = action === 'on';
        await user.save();
      }

      session.autoReply = action === 'on';

      await sock.sendMessage(chatId, {
        text: `✅ Auto-reply has been turned *${action.toUpperCase()}*!\n\n` +
              `🤖 AI will ${action === 'on' ? 'now' : 'no longer'} respond to messages automatically.`
      });

    } catch (error) {
      await sock.sendMessage(chatId, {
        text: '❌ Failed to update settings.'
      });
    }
  }
};
