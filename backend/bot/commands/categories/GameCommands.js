const games = new Map();

module.exports = [
  {
    name: 'tictactoe',
    description: 'Play Tic Tac Toe',
    category: 'games',
    usage: '.tictactoe @user',
    aliases: ['ttt', 'xo'],
    cooldown: 5,
    async execute(sock, msg, args) {
      const chatId = msg.key.remoteJid;
      const opponent = args[0];
      
      if (!opponent) return await sock.sendMessage(chatId, { text: 'Tag someone to play! Usage: .tictactoe @user' });
      
      games.set(chatId, {
        board: ['1','2','3','4','5','6','7','8','9'],
        current: 'X',
        players: [msg.key.participant || msg.key.remoteJid, opponent.replace(/[^0-9]/g, '') + '@s.whatsapp.net']
      });
      
      const board = `
 ${'1️⃣'} | ${'2️⃣'} | ${'3️⃣'}
─────────
 ${'4️⃣'} | ${'5️⃣'} | ${'6️⃣'}
─────────
 ${'7️⃣'} | ${'8️⃣'} | ${'9️⃣'}`;
      
      await sock.sendMessage(chatId, { 
        text: `🎮 *Tic Tac Toe*\n\n${board}\n\n❌ @${msg.key.participant?.split('@')[0] || 'You'}\n⭕ @${opponent.replace(/[^0-9]/g, '')}\n\nUse .move <1-9> to play!`,
        mentions: games.get(chatId).players
      });
    }
  },
  {
    name: 'move',
    description: 'Make a move in Tic Tac Toe',
    category: 'games',
    usage: '.move <1-9>',
    cooldown: 3,
    async execute(sock, msg, args) {
      const chatId = msg.key.remoteJid;
      const game = games.get(chatId);
      
      if (!game) return await sock.sendMessage(chatId, { text: 'No active game! Start with .tictactoe' });
      
      const pos = parseInt(args[0]) - 1;
      if (isNaN(pos) || pos < 0 || pos > 8) return await sock.sendMessage(chatId, { text: 'Use .move <1-9>' });
      
      if (game.board[pos] === '❌' || game.board[pos] === '⭕') {
        return await sock.sendMessage(chatId, { text: 'That spot is taken!' });
      }
      
      game.board[pos] = game.current;
      game.current = game.current === '❌' ? '⭕' : '❌';
      
      const boardDisplay = `
 ${game.board[0]} | ${game.board[1]} | ${game.board[2]}
─────────
 ${game.board[3]} | ${game.board[4]} | ${game.board[5]}
─────────
 ${game.board[6]} | ${game.board[7]} | ${game.board[8]}`;
      
      await sock.sendMessage(chatId, { text: `🎮 *Tic Tac Toe*\n\n${boardDisplay}\n\nTurn: ${game.current}` });
    }
  },
  {
    name: 'rps',
    description: 'Rock Paper Scissors',
    category: 'games',
    usage: '.rps <rock/paper/scissors>',
    aliases: ['rockpaperscissors'],
    cooldown: 5,
    async execute(sock, msg, args) {
      const choices = ['rock', 'paper', 'scissors'];
      const emojis = { rock: '🪨', paper: '📄', scissors: '✂️' };
      const userChoice = args[0]?.toLowerCase();
      
      if (!choices.includes(userChoice)) {
        return await sock.sendMessage(msg.key.remoteJid, { text: 'Choose: rock, paper, or scissors!' });
      }
      
      const botChoice = choices[Math.floor(Math.random() * 3)];
      let result;
      
      if (userChoice === botChoice) result = '🤝 Draw!';
      else if ((userChoice === 'rock' && botChoice === 'scissors') ||
               (userChoice === 'paper' && botChoice === 'rock') ||
               (userChoice === 'scissors' && botChoice === 'paper')) result = '🎉 You win!';
      else result = '😢 Bot wins!';
      
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `🎮 *Rock Paper Scissors*\n\nYou: ${emojis[userChoice]}\nBot: ${emojis[botChoice]}\n\n${result}` 
      });
    }
  },
  {
    name: 'guess',
    description: 'Guess the number game',
    category: 'games',
    usage: '.guess <number>',
    cooldown: 5,
    async execute(sock, msg, args) {
      const number = Math.floor(Math.random() * 10) + 1;
      const guess = parseInt(args[0]);
      
      if (isNaN(guess)) return await sock.sendMessage(msg.key.remoteJid, { text: 'Guess a number 1-10!' });
      
      const result = guess === number ? '🎉 Correct!' : guess < number ? '📈 Too low!' : '📉 Too high!';
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `🎲 *Number Guess*\n\nYou guessed: ${guess}\nNumber was: ${number}\n\n${result}` 
      });
    }
  },
  {
    name: 'slots',
    description: 'Slot machine game',
    category: 'games',
    cooldown: 5,
    async execute(sock, msg) {
      const symbols = ['🍎', '🍊', '🍇', '🍒', '💎', '7️⃣'];
      const result = [
        symbols[Math.floor(Math.random() * 6)],
        symbols[Math.floor(Math.random() * 6)],
        symbols[Math.floor(Math.random() * 6)]
      ];
      
      const win = result[0] === result[1] && result[1] === result[2];
      
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `🎰 *SLOT MACHINE*\n\n| ${result.join(' | ')} |\n\n${win ? '🎉 JACKPOT! You win!' : '😢 Try again!'}` 
      });
    }
  },
  {
    name: 'dice',
    description: 'Roll dice',
    category: 'games',
    usage: '.dice <sides>',
    cooldown: 3,
    async execute(sock, msg, args) {
      const sides = parseInt(args[0]) || 6;
      const roll = Math.floor(Math.random() * sides) + 1;
      await sock.sendMessage(msg.key.remoteJid, { text: `🎲 Rolled a ${roll}! (1-${sides})` });
    }
  },
  {
    name: '8ball',
    description: 'Magic 8-ball',
    category: 'games',
    usage: '.8ball <question>',
    aliases: ['magic8ball'],
    cooldown: 5,
    async execute(sock, msg, args) {
      const responses = ['Yes!', 'No.', 'Maybe...', 'Definitely!', 'Ask again later', 'Absolutely not', 'Sure thing!', 'Outlook good'];
      const answer = responses[Math.floor(Math.random() * responses.length)];
      
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `🎱 *Magic 8-Ball*\n\nQ: ${args.join(' ') || 'Will I be rich?'}\nA: *${answer}*` 
      });
    }
  },
  {
    name: 'truth',
    description: 'Truth question',
    category: 'games',
    cooldown: 5,
    async execute(sock, msg) {
      const truths = [
        "What's your biggest fear?",
        "What's the last lie you told?",
        "What's your most embarrassing moment?",
        "Who do you have a crush on?",
        "What's your deepest secret?"
      ];
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `🎯 *TRUTH*\n\n${truths[Math.floor(Math.random() * truths.length)]}` 
      });
    }
  },
  {
    name: 'dare',
    description: 'Dare challenge',
    category: 'games',
    cooldown: 5,
    async execute(sock, msg) {
      const dares = [
        "Send your last selfie!",
        "Text your crush 'I like you'",
        "Do 10 pushups",
        "Sing a song in voice note",
        "Tell us your password (jk!)"
      ];
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `😈 *DARE*\n\n${dares[Math.floor(Math.random() * dares.length)]}` 
      });
    }
  },
  {
    name: 'trivia',
    description: 'Trivia question',
    category: 'games',
    cooldown: 10,
    async execute(sock, msg) {
      const questions = [
        { q: "What's the capital of France?", a: "Paris" },
        { q: "How many continents are there?", a: "7" },
        { q: "What's the largest planet?", a: "Jupiter" }
      ];
      const q = questions[Math.floor(Math.random() * questions.length)];
      
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `❓ *TRIVIA*\n\n${q.q}\n\n_Use .answer to reveal answer_` 
      });
      
      // Store answer logic would go here
    }
  },
  {
    name: 'hangman',
    description: 'Play hangman',
    category: 'games',
    cooldown: 5,
    async execute(sock, msg) {
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `🎮 *HANGMAN*\n\nWord: _ _ _ _ _\nGuesses: \nTries left: 6\n\nUse .guessletter <letter>` 
      });
    }
  },
  {
    name: 'wordle',
    description: 'Play Wordle',
    category: 'games',
    cooldown: 5,
    async execute(sock, msg) {
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `🟩 *WORDLE*\n\nGuess the 5-letter word!\n\n🟨 ⬛ ⬛ 🟩 ⬛\n\nUse .word <guess>` 
      });
    }
  },
  {
    name: 'quiz',
    description: 'Start a quiz',
    category: 'games',
    cooldown: 10,
    async execute(sock, msg) {
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `🏆 *QUIZ STARTED!*\n\nFirst to answer wins!\n\nQ: What is 2+2?\nA) 3\nB) 4\nC) 5\n\nReply with letter!` 
      });
    }
  },
  {
    name: 'leaderboard',
    description: 'Show game leaderboard',
    category: 'games',
    aliases: ['lb', 'rank'],
    cooldown: 5,
    async execute(sock, msg) {
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `🏆 *LEADERBOARD*\n\n1. 🥇 Player1 - 1000 pts\n2. 🥈 Player2 - 850 pts\n3. 🥉 Player3 - 720 pts\n\nKeep playing to rank up!` 
      });
    }
  },
  {
    name: 'resetgame',
    description: 'Reset current game',
    category: 'games',
    cooldown: 3,
    async execute(sock, msg) {
      games.delete(msg.key.remoteJid);
      await sock.sendMessage(msg.key.remoteJid, { text: '🔄 Game reset! Start a new one.' });
    }
  }
];
