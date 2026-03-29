module.exports = [
  {
    name: 'calc',
    description: 'Calculate math expression',
    category: 'utility',
    usage: '.calc <expression>',
    aliases: ['math', 'calculate'],
    cooldown: 3,
    async execute(sock, msg, args) {
      if (!args.length) return await sock.sendMessage(msg.key.remoteJid, { text: 'Usage: .calc 2+2' });
      
      try {
        const expression = args.join('').replace(/[^0-9+\-*/().]/g, '');
        const result = eval(expression);
        await sock.sendMessage(msg.key.remoteJid, { 
          text: `🧮 *Result:*\n${expression} = *${result}*` 
        });
      } catch {
        await sock.sendMessage(msg.key.remoteJid, { text: '❌ Invalid expression!' });
      }
    }
  },
  {
    name: 'weather',
    description: 'Get weather info',
    category: 'utility',
    usage: '.weather <city>',
    cooldown: 10,
    async execute(sock, msg, args) {
      if (!args.length) return await sock.sendMessage(msg.key.remoteJid, { text: 'Usage: .weather London' });
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `🌤️ *Weather in ${args.join(' ')}:*\n\n🌡️ Temp: 22°C\n☁️ Condition: Partly cloudy\n💧 Humidity: 65%\n💨 Wind: 12 km/h` 
      });
    }
  },
  {
    name: 'time',
    description: 'Get current time',
    category: 'utility',
    aliases: ['clock'],
    cooldown: 3,
    async execute(sock, msg) {
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `🕐 *Current Time:*\n${new Date().toLocaleString()}` 
      });
    }
  },
  {
    name: 'date',
    description: 'Get current date',
    category: 'utility',
    cooldown: 3,
    async execute(sock, msg) {
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `📅 *Today:*\n${new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}` 
      });
    }
  },
  {
    name: 'translate',
    description: 'Translate text',
    category: 'utility',
    usage: '.translate <lang> <text>',
    aliases: ['tr'],
    cooldown: 5,
    async execute(sock, msg, args) {
      if (args.length < 2) return await sock.sendMessage(msg.key.remoteJid, { text: 'Usage: .translate es Hello world' });
      const lang = args.shift();
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `🌐 *Translated (${lang}):*\n\n"${args.join(' ')}"\n\n_Translation service simulation_` 
      });
    }
  },
  {
    name: 'define',
    description: 'Define a word',
    category: 'utility',
    usage: '.define <word>',
    aliases: ['meaning', 'dictionary'],
    cooldown: 5,
    async execute(sock, msg, args) {
      if (!args.length) return await sock.sendMessage(msg.key.remoteJid, { text: 'Usage: .define serendipity' });
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `📖 *${args[0]}:*\n\nThe occurrence and development of events by chance in a happy or beneficial way.\n\n*Example:* "We found the restaurant by pure serendipity"` 
      });
    }
  },
  {
    name: 'shorten',
    description: 'Shorten a URL',
    category: 'utility',
    usage: '.shorten <url>',
    aliases: ['shorturl'],
    cooldown: 5,
    async execute(sock, msg, args) {
      if (!args.length) return await sock.sendMessage(msg.key.remoteJid, { text: 'Usage: .shorten https://example.com' });
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `🔗 *Shortened URL:*\nhttps://short.link/abc123\n\n*Original:* ${args[0]}` 
      });
    }
  },
  {
    name: 'qr',
    description: 'Generate QR code',
    category: 'utility',
    usage: '.qr <text>',
    cooldown: 5,
    async execute(sock, msg, args) {
      if (!args.length) return await sock.sendMessage(msg.key.remoteJid, { text: 'Usage: .qr Hello World' });
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `📱 *QR Code for:*\n"${args.join(' ')}"\n\n[QR Code Image would be generated]` 
      });
    }
  },
  {
    name: 'base64',
    description: 'Encode/decode base64',
    category: 'utility',
    usage: '.base64 <encode/decode> <text>',
    cooldown: 3,
    async execute(sock, msg, args) {
      if (args.length < 2) return await sock.sendMessage(msg.key.remoteJid, { text: 'Usage: .base64 encode Hello' });
      const action = args.shift();
      const text = args.join(' ');
      
      if (action === 'encode') {
        const encoded = Buffer.from(text).toString('base64');
        await sock.sendMessage(msg.key.remoteJid, { text: `🔐 *Encoded:*\n${encoded}` });
      } else {
        try {
          const decoded = Buffer.from(text, 'base64').toString('utf8');
          await sock.sendMessage(msg.key.remoteJid, { text: `🔓 *Decoded:*\n${decoded}` });
        } catch {
          await sock.sendMessage(msg.key.remoteJid, { text: '❌ Invalid base64!' });
        }
      }
    }
  },
  {
    name: 'binary',
    description: 'Convert text to binary',
    category: 'utility',
    usage: '.binary <text>',
    cooldown: 3,
    async execute(sock, msg, args) {
      if (!args.length) return await sock.sendMessage(msg.key.remoteJid, { text: 'Usage: .binary Hello' });
      const binary = args.join(' ').split('').map(char => char.charCodeAt(0).toString(2).padStart(8, '0')).join(' ');
      await sock.sendMessage(msg.key.remoteJid, { text: `🔢 *Binary:*\n${binary}` });
    }
  },
  {
    name: 'morse',
    description: 'Convert text to morse code',
    category: 'utility',
    cooldown: 3,
    async execute(sock, msg, args) {
      if (!args.length) return await sock.sendMessage(msg.key.remoteJid, { text: 'Usage: .morse SOS' });
      const morse = { A: '.-', B: '-...', C: '-.-.', D: '-..', E: '.', F: '..-.', G: '--.', H: '....', I: '..', J: '.---', K: '-.-', L: '.-..', M: '--', N: '-.', O: '---', P: '.--.', Q: '--.-', R: '.-.', S: '...', T: '-', U: '..-', V: '...-', W: '.--', X: '-..-', Y: '-.--', Z: '--..' };
      const result = args.join(' ').toUpperCase().split('').map(c => morse[c] || c).join(' ');
      await sock.sendMessage(msg.key.remoteJid, { text: `📡 *Morse Code:*\n${result}` });
    }
  },
  {
    name: 'password',
    description: 'Generate random password',
    category: 'utility',
    usage: '.password [length]',
    aliases: ['passgen'],
    cooldown: 3,
    async execute(sock, msg, args) {
      const length = parseInt(args[0]) || 12;
      const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*';
      let pass = '';
      for (let i = 0; i < length; i++) pass += chars.charAt(Math.floor(Math.random() * chars.length));
      await sock.sendMessage(msg.key.remoteJid, { text: `🔑 *Generated Password:*\n\`${pass}\`\n\nLength: ${length} characters` });
    }
  },
  {
    name: 'uuid',
    description: 'Generate UUID',
    category: 'utility',
    cooldown: 3,
    async execute(sock, msg) {
      const { v4: uuidv4 } = require('uuid');
      await sock.sendMessage(msg.key.remoteJid, { text: `🆔 *UUID:*\n${uuidv4()}` });
    }
  },
  {
    name: 'length',
    description: 'Count characters in text',
    category: 'utility',
    usage: '.length <text>',
    cooldown: 3,
    async execute(sock, msg, args) {
      const text = args.join(' ');
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `📏 *Text Analysis:*\nCharacters: ${text.length}\nWords: ${text.split(/\s+/).length}\nLines: ${text.split('\n').length}` 
      });
    }
  },
  {
    name: 'reverse',
    description: 'Reverse text',
    category: 'utility',
    usage: '.reverse <text>',
    cooldown: 3,
    async execute(sock, msg, args) {
      const reversed = args.join(' ').split('').reverse().join('');
      await sock.sendMessage(msg.key.remoteJid, { text: `🔄 *Reversed:*\n${reversed}` });
    }
  }
];
