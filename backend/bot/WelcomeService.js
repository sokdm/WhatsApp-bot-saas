const CommandRegistry = require('./CommandRegistry');

class WelcomeService {
  static getWelcomeMessage(userName = 'User') {
    const totalCommands = CommandRegistry.getAll().length;
    
    return `╭───「 🎉 *WELCOME TO BOT SaaS* 」───╮
│
│ 👋 Hello *${userName}*!
│
│ 🤖 Your personal WhatsApp assistant is now
│    active with *${totalCommands}+* powerful commands!
│
│ 📱 *QUICK START:*
│ • Type *.help* - See all commands
│ • Type *.menu* - Open command menu
│ • Type *.info* - Bot information
│
│ 🔥 *FEATURED CATEGORIES:*
│ 👥 Group Management  🎬 Media Tools
│ 🤖 AI Assistant      📥 Downloads
│ 🎮 Fun & Games       🛠️ Utilities
│
│ 💡 *PRO TIP:* Use *.help <command>* for
│    detailed info on any command!
│
│ ⚡️ Your bot is ready to use!
│
╰───「 *Type .menu to begin* 」───╯`;
  }

  static getMenuText() {
    return CommandRegistry.getHelpText();
  }

  static async sendWelcome(sock, jid, userName) {
    try {
      await sock.sendMessage(jid, {
        text: this.getWelcomeMessage(userName)
      });
      
      // Send command list after 2 seconds
      setTimeout(async () => {
        await sock.sendMessage(jid, {
          text: this.getMenuText()
        });
      }, 2000);
    } catch (error) {
      console.error('Welcome message error:', error);
    }
  }
}

module.exports = WelcomeService;
