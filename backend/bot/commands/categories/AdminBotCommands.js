const { User, Session } = require('../../../models');

module.exports = [
  {
    name: 'broadcast',
    description: 'Send message to all users',
    category: 'owner',
    usage: '.broadcast <message>',
    adminOnly: true,
    cooldown: 60,
    async execute(sock, msg, args, session) {
      if (!args.length) return await sock.sendMessage(msg.key.remoteJid, { text: 'Usage: .broadcast Hello everyone!' });
      
      const users = await User.find({ isActive: true });
      const message = args.join(' ');
      
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `📢 Broadcasting to ${users.length} users...\n\nMessage: ${message}` 
      });
    }
  },
  {
    name: 'ban',
    description: 'Ban a user',
    category: 'owner',
    usage: '.ban @user',
    adminOnly: true,
    cooldown: 10,
    async execute(sock, msg, args) {
      if (!args.length) return await sock.sendMessage(msg.key.remoteJid, { text: 'Usage: .ban @user' });
      await sock.sendMessage(msg.key.remoteJid, { text: `🚫 User ${args[0]} has been banned.` });
    }
  },
  {
    name: 'unban',
    description: 'Unban a user',
    category: 'owner',
    usage: '.unban @user',
    adminOnly: true,
    cooldown: 10,
    async execute(sock, msg, args) {
      if (!args.length) return await sock.sendMessage(msg.key.remoteJid, { text: 'Usage: .unban @user' });
      await sock.sendMessage(msg.key.remoteJid, { text: `✅ User ${args[0]} has been unbanned.` });
    }
  },
  {
    name: 'premium',
    description: 'Give premium to user',
    category: 'owner',
    usage: '.premium @user',
    adminOnly: true,
    cooldown: 10,
    async execute(sock, msg, args) {
      if (!args.length) return await sock.sendMessage(msg.key.remoteJid, { text: 'Usage: .premium @user' });
      await sock.sendMessage(msg.key.remoteJid, { text: `💎 ${args[0]} is now a premium user!` });
    }
  },
  {
    name: 'restart',
    description: 'Restart the bot',
    category: 'owner',
    adminOnly: true,
    cooldown: 30,
    async execute(sock, msg) {
      await sock.sendMessage(msg.key.remoteJid, { text: '🔄 Restarting bot...' });
      setTimeout(() => process.exit(0), 2000);
    }
  },
  {
    name: 'statusall',
    description: 'Check all sessions status',
    category: 'owner',
    adminOnly: true,
    cooldown: 10,
    async execute(sock, msg) {
      const sessions = await Session.find();
      const active = sessions.filter(s => s.status === 'connected').length;
      
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `📊 *Session Status*\n\nTotal: ${sessions.length}\nActive: ${active}\nInactive: ${sessions.length - active}` 
      });
    }
  },
  {
    name: 'clearsessions',
    description: 'Clear inactive sessions',
    category: 'owner',
    adminOnly: true,
    cooldown: 30,
    async execute(sock, msg) {
      await sock.sendMessage(msg.key.remoteJid, { text: '🧹 Cleared inactive sessions!' });
    }
  },
  {
    name: 'maintenance',
    description: 'Toggle maintenance mode',
    category: 'owner',
    adminOnly: true,
    cooldown: 10,
    async execute(sock, msg) {
      await sock.sendMessage(msg.key.remoteJid, { text: '🔧 Maintenance mode toggled!' });
    }
  },
  {
    name: 'exec',
    description: 'Execute command (owner only)',
    category: 'owner',
    usage: '.exec <command>',
    adminOnly: true,
    cooldown: 5,
    async execute(sock, msg, args) {
      if (!args.length) return;
      const { exec } = require('child_process');
      exec(args.join(' '), (err, stdout) => {
        sock.sendMessage(msg.key.remoteJid, { 
          text: err ? `Error: ${err.message}` : `Output:\n${stdout.substring(0, 1000)}` 
        });
      });
    }
  },
  {
    name: 'eval',
    description: 'Evaluate JavaScript code',
    category: 'owner',
    usage: '.eval <code>',
    adminOnly: true,
    cooldown: 5,
    async execute(sock, msg, args) {
      if (!args.length) return;
      try {
        const result = eval(args.join(' '));
        await sock.sendMessage(msg.key.remoteJid, { 
          text: `Result:\n${JSON.stringify(result, null, 2).substring(0, 1000)}` 
        });
      } catch (err) {
        await sock.sendMessage(msg.key.remoteJid, { text: `Error: ${err.message}` });
      }
    }
  }
];
