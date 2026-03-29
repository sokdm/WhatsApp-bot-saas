module.exports = [
  {
    name: 'joke',
    description: 'Get a random joke',
    category: 'fun',
    aliases: ['funny'],
    cooldown: 5,
    async execute(sock, msg) {
      const jokes = [
        "Why don't scientists trust atoms? Because they make up everything!",
        "Why did the scarecrow win an award? He was outstanding in his field!",
        "Why don't eggs tell jokes? They'd crack each other up!",
        "What do you call a fake noodle? An impasta!",
        "Why did the math book look sad? Because it had too many problems."
      ];
      const joke = jokes[Math.floor(Math.random() * jokes.length)];
      await sock.sendMessage(msg.key.remoteJid, { text: `😂 *Joke:*\n\n${joke}` });
    }
  },
  {
    name: 'meme',
    description: 'Get a random meme',
    category: 'fun',
    cooldown: 5,
    async execute(sock, msg) {
      await sock.sendMessage(msg.key.remoteJid, { text: '🎭 *Meme:*\n\n[Funny meme would appear here]\n\n_Source: r/memes_' });
    }
  },
  {
    name: 'quote',
    description: 'Get an inspirational quote',
    category: 'fun',
    cooldown: 5,
    async execute(sock, msg) {
      const quotes = [
        "The only way to do great work is to love what you do. - Steve Jobs",
        "Innovation distinguishes between a leader and a follower. - Steve Jobs",
        "Stay hungry, stay foolish. - Steve Jobs",
        "The future belongs to those who believe in the beauty of their dreams. - Eleanor Roosevelt"
      ];
      const quote = quotes[Math.floor(Math.random() * quotes.length)];
      await sock.sendMessage(msg.key.remoteJid, { text: `💭 *Quote:*\n\n"${quote}"` });
    }
  },
  {
    name: 'fact',
    description: 'Get a random fact',
    category: 'fun',
    cooldown: 5,
    async execute(sock, msg) {
      const facts = [
        "Honey never spoils. Archaeologists have found 3000-year-old honey in Egyptian tombs!",
        "Octopuses have three hearts and blue blood.",
        "Bananas are berries, but strawberries aren't!",
        "A day on Venus is longer than its year."
      ];
      const fact = facts[Math.floor(Math.random() * facts.length)];
      await sock.sendMessage(msg.key.remoteJid, { text: `🧠 *Did You Know?*\n\n${fact}` });
    }
  },
  {
    name: 'roll',
    description: 'Roll a dice',
    category: 'fun',
    aliases: ['dice'],
    cooldown: 3,
    async execute(sock, msg) {
      const roll = Math.floor(Math.random() * 6) + 1;
      await sock.sendMessage(msg.key.remoteJid, { text: `🎲 You rolled a *${roll}*!` });
    }
  },
  {
    name: 'flip',
    description: 'Flip a coin',
    category: 'fun',
    aliases: ['coin'],
    cooldown: 3,
    async execute(sock, msg) {
      const result = Math.random() < 0.5 ? 'Heads' : 'Tails';
      await sock.sendMessage(msg.key.remoteJid, { text: `🪙 *${result}*!` });
    }
  },
  {
    name: 'rate',
    description: 'Rate something 1-10',
    category: 'fun',
    usage: '.rate <thing>',
    cooldown: 5,
    async execute(sock, msg, args) {
      if (!args.length) return await sock.sendMessage(msg.key.remoteJid, { text: 'Usage: .rate <something>' });
      const rating = Math.floor(Math.random() * 10) + 1;
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `📊 I'd rate *${args.join(' ')}* a *${rating}/10*!` 
      });
    }
  },
  {
    name: 'ship',
    description: 'Ship two users',
    category: 'fun',
    usage: '.ship @user1 @user2',
    cooldown: 10,
    async execute(sock, msg, args) {
      const percent = Math.floor(Math.random() * 100);
      const bar = '█'.repeat(Math.floor(percent / 10)) + '░'.repeat(10 - Math.floor(percent / 10));
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `💕 *Compatibility Check*\n\n${args[0] || 'Someone'} 💘 ${args[1] || 'Someone'}\n\n[${bar}] *${percent}%*\n\n${percent > 80 ? '🔥 Perfect match!' : percent > 50 ? '💫 Good potential!' : '💔 Maybe not...'}` 
      });
    }
  },
  {
    name: 'kill',
    description: 'Kill someone (joke)',
    category: 'fun',
    usage: '.kill @user',
    cooldown: 5,
    async execute(sock, msg, args) {
      const methods = ['with a spoon', 'with kindness', 'with a keyboard', 'with bad jokes', 'with love'];
      const method = methods[Math.floor(Math.random() * methods.length)];
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `🔪 ${args[0] || 'Someone'} was killed ${method}!` 
      });
    }
  },
  {
    name: 'hug',
    description: 'Hug someone',
    category: 'fun',
    usage: '.hug @user',
    cooldown: 5,
    async execute(sock, msg, args) {
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `🤗 ${args[0] || 'You'} received a warm hug!` 
      });
    }
  },
  {
    name: 'kiss',
    description: 'Kiss someone',
    category: 'fun',
    usage: '.kiss @user',
    cooldown: 5,
    async execute(sock, msg, args) {
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `💋 ${args[0] || 'You'} got a kiss!` 
      });
    }
  },
  {
    name: 'slap',
    description: 'Slap someone',
    category: 'fun',
    usage: '.slap @user',
    cooldown: 5,
    async execute(sock, msg, args) {
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `👋 *SLAP!* ${args[0] || 'Someone'} was slapped!` 
      });
    }
  },
  {
    name: 'poke',
    description: 'Poke someone',
    category: 'fun',
    usage: '.poke @user',
    cooldown: 5,
    async execute(sock, msg, args) {
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `👉 ${args[0] || 'You'} got poked! Poke back?` 
      });
    }
  },
  {
    name: 'highfive',
    description: 'High five someone',
    category: 'fun',
    usage: '.highfive @user',
    cooldown: 5,
    async execute(sock, msg, args) {
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `🙌 High five to ${args[0] || 'you'}!` 
      });
    }
  },
  {
    name: 'wave',
    description: 'Wave at someone',
    category: 'fun',
    usage: '.wave @user',
    cooldown: 5,
    async execute(sock, msg, args) {
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `👋 ${args[0] || 'Everyone'} is waving at you!` 
      });
    }
  },
  {
    name: 'wasted',
    description: 'GTA Wasted effect on image',
    category: 'fun',
    cooldown: 5,
    async execute(sock, msg) {
      await sock.sendMessage(msg.key.remoteJid, { text: '💀 *WASTED* (GTA style effect)' });
    }
  },
  {
    name: 'triggered',
    description: 'Triggered effect on image',
    category: 'fun',
    cooldown: 5,
    async execute(sock, msg) {
      await sock.sendMessage(msg.key.remoteJid, { text: '😤 *TRIGGERED* (Effect applied)' });
    }
  },
  {
    name: 'beautiful',
    description: 'Beautiful effect on image',
    category: 'fun',
    cooldown: 5,
    async execute(sock, msg) {
      await sock.sendMessage(msg.key.remoteJid, { text: '💖 *Beautiful!* (Effect applied)' });
    }
  },
  {
    name: 'facepalm',
    description: 'Facepalm reaction',
    category: 'fun',
    cooldown: 5,
    async execute(sock, msg) {
      await sock.sendMessage(msg.key.remoteJid, { text: '🤦 *Facepalm*' });
    }
  },
  {
    name: 'shrug',
    description: 'Shrug ASCII art',
    category: 'fun',
    cooldown: 3,
    async execute(sock, msg) {
      await sock.sendMessage(msg.key.remoteJid, { text: '¯\\_(ツ)_/¯' });
    }
  }
];
