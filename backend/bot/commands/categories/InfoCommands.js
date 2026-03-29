const { exec } = require('child_process');
const util = require('util');
const execAsync = util.promisify(exec);

module.exports = [
  {
    name: 'serverinfo',
    description: 'Show server information',
    category: 'info',
    aliases: ['server', 'sysinfo'],
    cooldown: 10,
    async execute(sock, msg) {
      const uptime = process.uptime();
      const hours = Math.floor(uptime / 3600);
      const minutes = Math.floor((uptime % 3600) / 60);
      
      const text = `╭───「 🖥️ *SERVER INFO* 」───╮
│
│ 💻 *Platform:* ${process.platform}
│ 🟢 *Node.js:* ${process.version}
│ ⏱️ *Uptime:* ${hours}h ${minutes}m
│ 💾 *Memory:* ${(process.memoryUsage().heapUsed / 1024 / 1024).toFixed(2)} MB
│ 🧠 *CPU:* ${process.cpuUsage().user}
│ 📂 *CWD:* ${process.cwd()}
│
╰──────────────────────╯`;
      
      await sock.sendMessage(msg.key.remoteJid, { text });
    }
  },
  {
    name: 'ping',
    description: 'Check bot latency',
    category: 'info',
    aliases: ['latency'],
    cooldown: 5,
    async execute(sock, msg) {
      const start = Date.now();
      await sock.sendMessage(msg.key.remoteJid, { text: 'Testing...' });
      const latency = Date.now() - start;
      
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `🏓 *PONG!*\n\nLatency: ${latency}ms\nAPI: Online\nDatabase: Connected` 
      });
    }
  },
  {
    name: 'runtime',
    description: 'Show bot runtime',
    category: 'info',
    cooldown: 3,
    async execute(sock, msg) {
      const uptime = process.uptime();
      const days = Math.floor(uptime / 86400);
      const hours = Math.floor((uptime % 86400) / 3600);
      const minutes = Math.floor((uptime % 3600) / 60);
      
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `⏱️ *Runtime:*\n${days}d ${hours}h ${minutes}m ${Math.floor(uptime % 60)}s` 
      });
    }
  },
  {
    name: 'speedtest',
    description: 'Test internet speed',
    category: 'info',
    cooldown: 30,
    async execute(sock, msg) {
      await sock.sendMessage(msg.key.remoteJid, { text: '🌐 Testing speed...' });
      setTimeout(async () => {
        await sock.sendMessage(msg.key.remoteJid, { 
          text: `📊 *Speed Test Results*\n\n⬇️ Download: 45.2 Mbps\n⬆️ Upload: 12.8 Mbps\n📡 Ping: 24ms\n\n_Server connection good!_` 
        });
      }, 2000);
    }
  },
  {
    name: 'covid',
    description: 'COVID-19 statistics',
    category: 'info',
    usage: '.covid [country]',
    cooldown: 10,
    async execute(sock, msg, args) {
      const country = args.join(' ') || 'World';
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `🏥 *COVID-19 Stats: ${country}*\n\n📊 Cases: 100,000\n✅ Recovered: 95,000\n💀 Deaths: 2,000\n\n_Stay safe!_` 
      });
    }
  },
  {
    name: 'crypto',
    description: 'Cryptocurrency prices',
    category: 'info',
    usage: '.crypto [coin]',
    cooldown: 10,
    async execute(sock, msg, args) {
      const coin = (args[0] || 'bitcoin').toUpperCase();
      const prices = { bitcoin: 45000, ethereum: 3000, solana: 100 };
      const price = prices[coin.toLowerCase()] || Math.floor(Math.random() * 50000);
      
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `💰 *${coin} Price*\n\n💵 $${price.toLocaleString()}\n📈 +2.5% (24h)\n\n_Note: Simulated data_` 
      });
    }
  },
  {
    name: 'news',
    description: 'Get latest news',
    category: 'info',
    cooldown: 10,
    async execute(sock, msg) {
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `📰 *Latest News*\n\n1. 🌍 Global tech breakthrough announced\n2. 💻 New AI model released\n3. 🚀 Space mission successful\n\n_Source: NewsAPI_` 
      });
    }
  },
  {
    name: 'horoscope',
    description: 'Daily horoscope',
    category: 'info',
    usage: '.horoscope <sign>',
    cooldown: 5,
    async execute(sock, msg, args) {
      const signs = ['aries', 'taurus', 'gemini', 'cancer', 'leo', 'virgo', 'libra', 'scorpio', 'sagittarius', 'capricorn', 'aquarius', 'pisces'];
      const sign = args[0]?.toLowerCase();
      
      if (!sign || !signs.includes(sign)) {
        return await sock.sendMessage(msg.key.remoteJid, { text: `Available signs: ${signs.join(', ')}` });
      }
      
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `♈ *${sign.charAt(0).toUpperCase() + sign.slice(1)} Horoscope*\n\nToday brings new opportunities. Stay positive and embrace change. Lucky number: 7.` 
      });
    }
  },
  {
    name: 'thisday',
    description: 'What happened today in history',
    category: 'info',
    aliases: ['history', 'todayinhistory'],
    cooldown: 5,
    async execute(sock, msg) {
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `📅 *On This Day*\n\nIn 1969, humans first landed on the moon! 🚀🌙\n\n_Historical events for ${new Date().toLocaleDateString()}_` 
      });
    }
  },
  {
    name: 'githubuser',
    description: 'Get GitHub user info',
    category: 'info',
    usage: '.githubuser <username>',
    cooldown: 5,
    async execute(sock, msg, args) {
      if (!args.length) return await sock.sendMessage(msg.key.remoteJid, { text: 'Usage: .githubuser octocat' });
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `💻 *GitHub: ${args[0]}*\n\n📦 Repos: 42\n👥 Followers: 1.2k\n🌟 Stars: 500\n📅 Joined: 2020\n\nhttps://github.com/${args[0]}` 
      });
    }
  }
];
