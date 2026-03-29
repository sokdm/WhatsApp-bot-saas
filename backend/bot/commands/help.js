module.exports = {
  name: 'help',
  description: 'Show all available commands',
  cooldown: 3,
  async execute(sock, msg, args, session) {
    const chatId = msg.key.remoteJid;
    
    const commands = [
      { name: 'tagall', desc: 'Mention all group members', emoji: '📢' },
      { name: 'vv', desc: 'Unlock view-once media', emoji: '🔓' },
      { name: 'save', desc: 'Save status/download videos', emoji: '💾' },
      { name: 'status', desc: 'View saved statuses', emoji: '📱' },
      { name: 'autoreply', desc: 'Toggle AI auto-response', emoji: '🤖' },
      { name: 'help', desc: 'Show this help message', emoji: '❓' }
    ];

    let text = `╭───「 🤖 *BOT COMMAND CENTER* 」───╮\n│\n`;
    
    commands.forEach(cmd => {
      text += `│ ${cmd.emoji} *${cmd.name}*\n`;
      text += `│    ${cmd.desc}\n│\n`;
    });

    text += `│ 📌 *Prefix:* Use "." before commands\n`;
    text += `│ 🔒 *Cooldown:* Some commands have cooldowns\n`;
    text += `╰───「 *WhatsApp Bot SaaS* 」───╯`;

    await sock.sendMessage(chatId, { text });
  }
};
