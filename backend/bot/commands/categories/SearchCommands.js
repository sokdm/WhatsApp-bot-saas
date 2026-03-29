module.exports = [
  {
    name: 'google',
    description: 'Search Google',
    category: 'search',
    usage: '.google <query>',
    aliases: ['g', 'search'],
    cooldown: 10,
    async execute(sock, msg, args) {
      if (!args.length) return await sock.sendMessage(msg.key.remoteJid, { text: 'Usage: .google how to code' });
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `🔍 *Google Search:* "${args.join(' ')}"\n\n1. Result One - https://example.com/1\n2. Result Two - https://example.com/2\n3. Result Three - https://example.com/3` 
      });
    }
  },
  {
    name: 'youtube',
    description: 'Search YouTube',
    category: 'search',
    usage: '.youtube <query>',
    aliases: ['yt', 'ytsearch'],
    cooldown: 10,
    async execute(sock, msg, args) {
      if (!args.length) return await sock.sendMessage(msg.key.remoteJid, { text: 'Usage: .youtube funny cats' });
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `📺 *YouTube Search:* "${args.join(' ')}"\n\n1. 🎬 Funny Cats Compilation - 5M views\n2. 🎬 Cats Being Silly - 2M views\n3. 🎬 Ultimate Cat Fails - 8M views` 
      });
    }
  },
  {
    name: 'pinterest',
    description: 'Search Pinterest images',
    category: 'search',
    usage: '.pinterest <query>',
    aliases: ['pin'],
    cooldown: 10,
    async execute(sock, msg, args) {
      if (!args.length) return await sock.sendMessage(msg.key.remoteJid, { text: 'Usage: .pinterest aesthetic wallpaper' });
      await sock.sendMessage(msg.key.remoteJid, { text: `📌 *Pinterest Results for:* "${args.join(' ')}"\n\n[Image results would appear here]` });
    }
  },
  {
    name: 'wiki',
    description: 'Search Wikipedia',
    category: 'search',
    usage: '.wiki <topic>',
    aliases: ['wikipedia'],
    cooldown: 10,
    async execute(sock, msg, args) {
      if (!args.length) return await sock.sendMessage(msg.key.remoteJid, { text: 'Usage: .wiki JavaScript' });
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `📚 *Wikipedia: ${args.join(' ')}*\n\nJavaScript is a programming language that conforms to the ECMAScript specification. JavaScript is high-level, often just-in-time compiled, and multi-paradigm.\n\n_Read more: https://en.wikipedia.org/wiki/JavaScript_` 
      });
    }
  },
  {
    name: 'github',
    description: 'Search GitHub repositories',
    category: 'search',
    usage: '.github <repo>',
    aliases: ['gh'],
    cooldown: 10,
    async execute(sock, msg, args) {
      if (!args.length) return await sock.sendMessage(msg.key.remoteJid, { text: 'Usage: .github whatsapp-bot' });
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `💻 *GitHub Search:* "${args.join(' ')}"\n\n1. 📦 user/whatsapp-bot ⭐ 1.2k\n   WhatsApp bot implementation\n\n2. 📦 another/cool-bot ⭐ 856\n   Advanced bot features` 
      });
    }
  },
  {
    name: 'npm',
    description: 'Search NPM packages',
    category: 'search',
    usage: '.npm <package>',
    cooldown: 10,
    async execute(sock, msg, args) {
      if (!args.length) return await sock.sendMessage(msg.key.remoteJid, { text: 'Usage: .npm express' });
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `📦 *NPM Search:* "${args.join(' ')}"\n\n1. 📦 express (23M downloads/week)\n   Fast, unopinionated web framework\n\n2. 📦 express-session (2M downloads/week)\n   Simple session middleware` 
      });
    }
  },
  {
    name: 'lyrics',
    description: 'Search song lyrics',
    category: 'search',
    usage: '.lyrics <song>',
    cooldown: 10,
    async execute(sock, msg, args) {
      if (!args.length) return await sock.sendMessage(msg.key.remoteJid, { text: 'Usage: .lyrics Bohemian Rhapsody' });
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `🎵 *Lyrics: ${args.join(' ')}*\n\nIs this the real life?\nIs this just fantasy?\nCaught in a landslide\nNo escape from reality...\n\n_Full lyrics: https://genius.com/..._` 
      });
    }
  },
  {
    name: 'movie',
    description: 'Search movie info',
    category: 'search',
    usage: '.movie <title>',
    cooldown: 10,
    async execute(sock, msg, args) {
      if (!args.length) return await sock.sendMessage(msg.key.remoteJid, { text: 'Usage: .movie Inception' });
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `🎬 *Movie: ${args.join(' ')}*\n\n⭐ Rating: 8.8/10\n📅 Year: 2010\n🎭 Genre: Sci-Fi, Action\n⏱️ Duration: 2h 28m\n\n_A thief who steals corporate secrets through dream-sharing technology..._` 
      });
    }
  },
  {
    name: 'anime',
    description: 'Search anime info',
    category: 'search',
    usage: '.anime <title>',
    cooldown: 10,
    async execute(sock, msg, args) {
      if (!args.length) return await sock.sendMessage(msg.key.remoteJid, { text: 'Usage: .anime Attack on Titan' });
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `🇯🇵 *Anime: ${args.join(' ')}*\n\n⭐ Rating: 9.0/10\n📺 Episodes: 87\n📅 Aired: 2013-2023\n🎭 Genres: Action, Drama, Fantasy\n\n_Humanity fights for survival against Titans..._` 
      });
    }
  },
  {
    name: 'manga',
    description: 'Search manga info',
    category: 'search',
    usage: '.manga <title>',
    cooldown: 10,
    async execute(sock, msg, args) {
      if (!args.length) return await sock.sendMessage(msg.key.remoteJid, { text: 'Usage: .manga One Piece' });
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `📖 *Manga: ${args.join(' ')}*\n\n⭐ Rating: 9.2/10\n📚 Chapters: 1090+\n📅 Status: Ongoing\n🎭 Genres: Adventure, Fantasy\n\n_Follow Monkey D. Luffy and his pirate crew..._` 
      });
    }
  }
];
