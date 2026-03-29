module.exports = [
  {
    name: 'ytmp3',
    description: 'Download YouTube audio',
    category: 'download',
    usage: '.ytmp3 <url>',
    aliases: ['ytaudio', 'ytmusic'],
    cooldown: 30,
    async execute(sock, msg, args) {
      if (!args.length) return await sock.sendMessage(msg.key.remoteJid, { text: 'Usage: .ytmp3 https://youtube.com/watch?v=...' });
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `🎵 *YouTube Audio*\n\n⏳ Downloading...\n🔗 ${args[0]}\n\n_Please wait, this may take a moment_` 
      });
    }
  },
  {
    name: 'ytmp4',
    description: 'Download YouTube video',
    category: 'download',
    usage: '.ytmp4 <url>',
    aliases: ['ytvideo'],
    cooldown: 30,
    async execute(sock, msg, args) {
      if (!args.length) return await sock.sendMessage(msg.key.remoteJid, { text: 'Usage: .ytmp4 https://youtube.com/watch?v=...' });
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `🎬 *YouTube Video*\n\n⏳ Downloading...\n🔗 ${args[0]}\n\n_Please wait, this may take a moment_` 
      });
    }
  },
  {
    name: 'tiktok',
    description: 'Download TikTok video',
    category: 'download',
    usage: '.tiktok <url>',
    aliases: ['tt', 'ttdl'],
    cooldown: 20,
    async execute(sock, msg, args) {
      if (!args.length) return await sock.sendMessage(msg.key.remoteJid, { text: 'Usage: .tiktok https://tiktok.com/...' });
      await sock.sendMessage(msg.key.remoteJid, { text: '🎵 *TikTok Download*\n\n⏳ Processing...' });
    }
  },
  {
    name: 'instagram',
    description: 'Download Instagram post',
    category: 'download',
    usage: '.instagram <url>',
    aliases: ['ig', 'igdl'],
    cooldown: 20,
    async execute(sock, msg, args) {
      if (!args.length) return await sock.sendMessage(msg.key.remoteJid, { text: 'Usage: .instagram https://instagram.com/p/...' });
      await sock.sendMessage(msg.key.remoteJid, { text: '📸 *Instagram Download*\n\n⏳ Processing...' });
    }
  },
  {
    name: 'facebook',
    description: 'Download Facebook video',
    category: 'download',
    usage: '.facebook <url>',
    aliases: ['fb', 'fbdl'],
    cooldown: 20,
    async execute(sock, msg, args) {
      if (!args.length) return await sock.sendMessage(msg.key.remoteJid, { text: 'Usage: .facebook https://facebook.com/...' });
      await sock.sendMessage(msg.key.remoteJid, { text: '👍 *Facebook Download*\n\n⏳ Processing...' });
    }
  },
  {
    name: 'twitter',
    description: 'Download Twitter/X video',
    category: 'download',
    usage: '.twitter <url>',
    aliases: ['x', 'twdl'],
    cooldown: 20,
    async execute(sock, msg, args) {
      if (!args.length) return await sock.sendMessage(msg.key.remoteJid, { text: 'Usage: .twitter https://x.com/...' });
      await sock.sendMessage(msg.key.remoteJid, { text: '🐦 *Twitter Download*\n\n⏳ Processing...' });
    }
  },
  {
    name: 'spotify',
    description: 'Download Spotify track',
    category: 'download',
    usage: '.spotify <url>',
    aliases: ['spot'],
    cooldown: 25,
    async execute(sock, msg, args) {
      if (!args.length) return await sock.sendMessage(msg.key.remoteJid, { text: 'Usage: .spotify https://open.spotify.com/track/...' });
      await sock.sendMessage(msg.key.remoteJid, { text: '🎧 *Spotify Download*\n\n⏳ Processing...' });
    }
  },
  {
    name: 'soundcloud',
    description: 'Download SoundCloud track',
    category: 'download',
    usage: '.soundcloud <url>',
    aliases: ['sc'],
    cooldown: 25,
    async execute(sock, msg, args) {
      if (!args.length) return await sock.sendMessage(msg.key.remoteJid, { text: 'Usage: .soundcloud https://soundcloud.com/...' });
      await sock.sendMessage(msg.key.remoteJid, { text: '☁️ *SoundCloud Download*\n\n⏳ Processing...' });
    }
  },
  {
    name: 'mediafire',
    description: 'Download MediaFire file',
    category: 'download',
    usage: '.mediafire <url>',
    cooldown: 30,
    async execute(sock, msg, args) {
      if (!args.length) return await sock.sendMessage(msg.key.remoteJid, { text: 'Usage: .mediafire https://mediafire.com/...' });
      await sock.sendMessage(msg.key.remoteJid, { text: '📁 *MediaFire Download*\n\n⏳ Processing...' });
    }
  },
  {
    name: 'gdrive',
    description: 'Download Google Drive file',
    category: 'download',
    usage: '.gdrive <url>',
    aliases: ['drive'],
    cooldown: 30,
    async execute(sock, msg, args) {
      if (!args.length) return await sock.sendMessage(msg.key.remoteJid, { text: 'Usage: .gdrive https://drive.google.com/...' });
      await sock.sendMessage(msg.key.remoteJid, { text: '☁️ *Google Drive Download*\n\n⏳ Processing...' });
    }
  }
];
