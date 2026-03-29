class CommandRegistry {
  constructor() {
    this.commands = new Map();
    this.categories = new Map();
  }

  register(command) {
    // Register main command
    this.commands.set(command.name, command);
    
    // Register aliases
    if (command.aliases) {
      command.aliases.forEach(alias => {
        this.commands.set(alias, { ...command, isAlias: true, mainName: command.name });
      });
    }

    // Organize by category
    if (!this.categories.has(command.category)) {
      this.categories.set(command.category, []);
    }
    this.categories.get(command.category).push(command);
  }

  get(name) {
    return this.commands.get(name);
  }

  getAll() {
    return Array.from(this.commands.values()).filter(cmd => !cmd.isAlias);
  }

  getByCategory(category) {
    return this.categories.get(category) || [];
  }

  getCategories() {
    return Array.from(this.categories.keys());
  }

  getHelpText() {
    let text = `╭───「 🤖 *BOT COMMAND CENTER* 」───╮\n│\n`;
    
    for (const [category, commands] of this.categories) {
      const emoji = this.getCategoryEmoji(category);
      text += `│ ${emoji} *${category.toUpperCase()}*\n`;
      commands.forEach(cmd => {
        text += `│   • .${cmd.name} - ${cmd.description}\n`;
      });
      text += `│\n`;
    }
    
    text += `╰───「 Total: ${this.getAll().length} Commands 」───╯`;
    return text;
  }

  getDetailedHelp(commandName) {
    const cmd = this.get(commandName);
    if (!cmd) return null;

    let text = `╭───「 📖 *COMMAND HELP* 」───╮\n│\n`;
    text += `│ 🔤 *Name:* ${cmd.name}\n`;
    text += `│ 📝 *Description:* ${cmd.description}\n`;
    text += `│ 📂 *Category:* ${cmd.category}\n`;
    if (cmd.aliases?.length) {
      text += `│ 🏷️ *Aliases:* ${cmd.aliases.join(', ')}\n`;
    }
    text += `│ ⏱️ *Cooldown:* ${cmd.cooldown || 3}s\n`;
    text += `│ 👥 *Usage:* ${cmd.usage || `.${cmd.name}`}\n`;
    if (cmd.examples?.length) {
      text += `│ 💡 *Examples:*\n`;
      cmd.examples.forEach(ex => text += `│    • ${ex}\n`);
    }
    text += `│\n╰──────────────────────╯`;
    return text;
  }

  getCategoryEmoji(category) {
    const emojis = {
      general: '🌟',
      admin: '👑',
      group: '👥',
      media: '🎬',
      fun: '🎮',
      utility: '🛠️',
      ai: '🤖',
      download: '📥',
      search: '🔍',
      converter: '🔄',
      sticker: '🎨',
      games: '🎲',
      info: 'ℹ️',
      owner: '🔒'
    };
    return emojis[category] || '📌';
  }
}

module.exports = new CommandRegistry();
