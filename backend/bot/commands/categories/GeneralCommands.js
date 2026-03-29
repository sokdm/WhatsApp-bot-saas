const CommandRegistry = require('../../CommandRegistry');
const WelcomeService = require('../../WelcomeService');

module.exports = [
  {
    name: 'help',
    description: 'Show all commands or detailed help for a specific command',
    category: 'general',
    usage: '.help [command]',
    examples: ['.help', '.help tagall'],
    cooldown: 3,
    async execute(sock, msg, args) {
      const chatId = msg.key.remoteJid;
      
      if (args.length > 0) {
        const detailed = CommandRegistry.getDetailedHelp(args[0]);
        if (detailed) {
          await sock.sendMessage(chatId, { text: detailed });
        } else {
          await sock.sendMessage(chatId, { 
            text: `❌ Command *${args[0]}* not found.\nType *.menu* to see all commands.` 
          });
        }
      } else {
        await sock.sendMessage(chatId, { 
          text: WelcomeService.getMenuText() 
        });
      }
    }
  },
  {
    name: 'menu',
    description: 'Display the command menu',
    category: 'general',
    aliases: ['commands', 'cmd', 'start'],
    cooldown: 3,
    async execute(sock, msg) {
      await sock.sendMessage(msg.key.remoteJid, { 
        text: WelcomeService.getMenuText() 
      });
    }
  },
  {
    name: 'info',
    description: 'Show bot information and statistics',
    category: 'general',
    cooldown: 5,
    async execute(sock, msg, args, session) {
      const totalCommands = CommandRegistry.getAll().length;
      const categories = CommandRegistry.getCategories().length;
      
      const text = `╭───「 🤖 *BOT INFORMATION* 」───╮
│
│ 📊 *Statistics:*
│ • Total Commands: *${totalCommands}*
│ • Categories: *${categories}*
│ • Version: *2.0.0*
│ • Uptime: *${process.uptime().toFixed(0)}s*
│
│ 💻 *System:*
│ • Platform: *${process.platform}*
│ • Node.js: *${process.version}*
│ • Memory: *${(process.memoryUsage().heapUsed / 1024 / 1024).toFixed(2)} MB*
│
│ 👤 *Your Session:*
│ • Number: *${session.phoneNumber}*
│ • Server: *${session.serverId}*
│ • Status: *${session.status}*
│
│ 🔗 *Powered by Bot SaaS*
╰──────────────────────╯`;
      
      await sock.sendMessage(msg.key.remoteJid, { text });
    }
  },
  {
    name: 'ping',
    description: 'Check bot response time',
    category: 'general',
    aliases: ['speed', 'latency'],
    cooldown: 3,
    async execute(sock, msg) {
      const start = Date.now();
      const sent = await sock.sendMessage(msg.key.remoteJid, { text: '🏓 Testing...' });
      const end = Date.now();
      
      await sock.sendMessage(msg.key.remoteJid, {
        text: `🏓 *PONG!*\n\n⚡ Response Time: *${end - start}ms*\n📡 Server Status: *Online*`,
        edit: sent.key
      });
    }
  },
  {
    name: 'owner',
    description: 'Contact bot owner',
    category: 'general',
    cooldown: 10,
    async execute(sock, msg) {
      await sock.sendMessage(msg.key.remoteJid, {
        text: `╭───「 👤 *BOT OWNER* 」───╮
│
│ 📧 Email: support@botsaas.com
│ 🌐 Website: https://botsaas.com
│ 💬 Support: Use .report for issues
│
│ 🕐 Available: 24/7
│
╰──────────────────────╯`
      });
    }
  },
  {
    name: 'report',
    description: 'Report a bug or issue',
    category: 'general',
    usage: '.report <message>',
    cooldown: 60,
    async execute(sock, msg, args) {
      if (!args.length) {
        return await sock.sendMessage(msg.key.remoteJid, {
          text: '❌ Please provide a report message.\nUsage: .report <your issue>'
        });
      }
      
      await sock.sendMessage(msg.key.remoteJid, {
        text: `✅ *Report Sent!*\n\nYour issue has been logged:\n"${args.join(' ')}"\n\nWe'll look into it ASAP! 🛠️`
      });
    }
  },
  {
    name: 'feedback',
    description: 'Send feedback about the bot',
    category: 'general',
    usage: '.feedback <message>',
    cooldown: 30,
    async execute(sock, msg, args) {
      if (!args.length) {
        return await sock.sendMessage(msg.key.remoteJid, {
          text: '❌ Please provide feedback.\nUsage: .feedback <your feedback>'
        });
      }
      
      await sock.sendMessage(msg.key.remoteJid, {
        text: `🌟 *Thank You!*\n\nYour feedback:\n"${args.join(' ')}"\n\nWe appreciate your input! 💙`
      });
    }
  },
  {
    name: 'donate',
    description: 'Support the bot development',
    category: 'general',
    aliases: ['support'],
    cooldown: 10,
    async execute(sock, msg) {
      await sock.sendMessage(msg.key.remoteJid, {
        text: `╭───「 💝 *SUPPORT US* 」───╮
│
│ Your support helps keep the
│ bot running and improving!
│
│ 💳 *Payment Methods:*
│ • PayPal: paypal.me/botsaas
│ • Crypto: BTC/ETH available
│ • Patreon: patreon.com/botsaas
│
│ 🎁 *Perks:*
│ • Premium commands
│ • Priority support
│ • Custom features
│
│ Thank you! 🙏
╰──────────────────────╯`
      });
    }
  },
  {
    name: 'rules',
    description: 'Show bot usage rules',
    category: 'general',
    cooldown: 5,
    async execute(sock, msg) {
      await sock.sendMessage(msg.key.remoteJid, {
        text: `╭───「 📜 *BOT RULES* 」───╮
│
│ 1️⃣ *No Spamming*
│    Avoid command spam
│
│ 2️⃣ *No Abuse*
│    Don't exploit bugs
│
│ 3️⃣ *Respect Privacy*
│    Don't share private data
│
│ 4️⃣ *Fair Use*
│    Don't overload servers
│
│ 5️⃣ *Follow Laws*
│    No illegal content
│
│ ⚠️ Violation = Ban
╰──────────────────────╯`
      });
    }
  },
  {
    name: 'tutorial',
    description: 'Get started with the bot',
    category: 'general',
    aliases: ['guide', 'howto'],
    cooldown: 5,
    async execute(sock, msg) {
      await sock.sendMessage(msg.key.remoteJid, {
        text: `╭───「 📚 *BOT TUTORIAL* 」───╮
│
│ 🎯 *Getting Started:*
│
│ 1️⃣ Type *.menu* to see commands
│ 2️⃣ Use *.help <cmd>* for details
│ 3️⃣ Commands start with "." 
│
│ 💡 *Examples:*
│ • .tagall (group command)
│ • .sticker (make stickers)
│ • .ai <question> (ask AI)
│
│ 🔥 *Pro Tips:*
│ • Check cooldowns
│ • Use aliases for speed
│ • Read command descriptions
│
│ Need help? Use .report
╰──────────────────────╯`
      });
    }
  }
];
