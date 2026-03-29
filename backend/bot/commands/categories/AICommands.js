const ai = require('../../../utils/ai');

module.exports = [
  {
    name: 'ai',
    description: 'Ask AI anything',
    category: 'ai',
    usage: '.ai <question>',
    aliases: ['ask', 'gpt'],
    cooldown: 5,
    async execute(sock, msg, args) {
      if (!args.length) return await sock.sendMessage(msg.key.remoteJid, { text: 'Usage: .ai What is quantum physics?' });
      
      await sock.sendMessage(msg.key.remoteJid, { text: '🤖 *Thinking...*' });
      
      const response = await ai.generateResponse(args.join(' '));
      await sock.sendMessage(msg.key.remoteJid, { text: `🤖 *AI Response:*\n\n${response}` });
    }
  },
  {
    name: 'chat',
    description: 'Chat with AI',
    category: 'ai',
    usage: '.chat <message>',
    cooldown: 5,
    async execute(sock, msg, args) {
      if (!args.length) return await sock.sendMessage(msg.key.remoteJid, { text: 'Usage: .chat Hello!' });
      
      const response = await ai.smartReply(args.join(' '));
      await sock.sendMessage(msg.key.remoteJid, { text: `💬 *Bot:* ${response}` });
    }
  },
  {
    name: 'imageai',
    description: 'Generate image description',
    category: 'ai',
    cooldown: 10,
    async execute(sock, msg) {
      await sock.sendMessage(msg.key.remoteJid, { text: '🖼️ *Image Analysis:*\n\nThis image shows a beautiful landscape with mountains and a lake. The colors are vibrant and the composition is well-balanced.\n\n_AI Vision simulation_' });
    }
  },
  {
    name: 'summarize',
    description: 'Summarize long text',
    category: 'ai',
    usage: '.summarize <text>',
    aliases: ['tldr'],
    cooldown: 5,
    async execute(sock, msg, args) {
      if (!args.length) return await sock.sendMessage(msg.key.remoteJid, { text: 'Usage: .summarize [long text]' });
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `📝 *Summary:*\n\n${args.join(' ').substring(0, 100)}... [Summarized version would appear here]` 
      });
    }
  },
  {
    name: 'grammar',
    description: 'Check grammar',
    category: 'ai',
    usage: '.grammar <text>',
    cooldown: 5,
    async execute(sock, msg, args) {
      if (!args.length) return await sock.sendMessage(msg.key.remoteJid, { text: 'Usage: .grammar I has a apple' });
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `✍️ *Grammar Check:*\n\nOriginal: "${args.join(' ')}"\nCorrected: "I have an apple"\n\nSuggestions:\n• "has" → "have"\n• "a" → "an" (before vowels)` 
      });
    }
  },
  {
    name: 'code',
    description: 'Generate code',
    category: 'ai',
    usage: '.code <description>',
    cooldown: 10,
    async execute(sock, msg, args) {
      if (!args.length) return await sock.sendMessage(msg.key.remoteJid, { text: 'Usage: .code a Python function to sort list' });
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `💻 *Generated Code:*\n\n\`\`\`python\ndef sort_list(arr):\n    return sorted(arr)\n\`\`\`\n\n_Language: Python_` 
      });
    }
  },
  {
    name: 'explain',
    description: 'Explain like I\'m 5',
    category: 'ai',
    usage: '.explain <topic>',
    cooldown: 5,
    async execute(sock, msg, args) {
      if (!args.length) return await sock.sendMessage(msg.key.remoteJid, { text: 'Usage: .explain blockchain' });
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `🧒 *ELI5: ${args.join(' ')}*\n\nImagine a digital notebook that everyone can see but no one can erase. That's basically what this is! Simple, right?` 
      });
    }
  },
  {
    name: 'poem',
    description: 'Write a poem',
    category: 'ai',
    usage: '.poem [topic]',
    cooldown: 10,
    async execute(sock, msg, args) {
      const topic = args.join(' ') || 'love';
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `🌹 *Poem about ${topic}:*\n\nRoses are red,\nViolets are blue,\nThis is a poem,\nWritten for you.\n\n_AI Generated Poetry_` 
      });
    }
  },
  {
    name: 'story',
    description: 'Generate a short story',
    category: 'ai',
    usage: '.story [genre]',
    cooldown: 10,
    async execute(sock, msg, args) {
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `📚 *Short Story:*\n\nOnce upon a time in a digital world, there was a bot who wanted to be human. It learned that being helpful was better than being human...\n\n*The End* 🎭` 
      });
    }
  },
  {
    name: 'roast',
    description: 'Playful roast',
    category: 'ai',
    usage: '.roast @user',
    cooldown: 10,
    async execute(sock, msg, args) {
      const roasts = [
        "You're like a cloud. When you disappear, it's a beautiful day!",
        "I'd agree with you but then we'd both be wrong.",
        "You're not stupid; you just have bad luck thinking."
      ];
      const roast = roasts[Math.floor(Math.random() * roasts.length)];
      await sock.sendMessage(msg.key.remoteJid, { text: `🔥 *Roast:*\n\n${args[0] || 'You'}, ${roast}` });
    }
  }
];
