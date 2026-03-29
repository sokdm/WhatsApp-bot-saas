module.exports = [
  {
    name: 'tagall',
    description: 'Mention all group members',
    category: 'group',
    groupOnly: true,
    cooldown: 15,
    async execute(sock, msg, args) {
      const chatId = msg.key.remoteJid;
      const groupMetadata = await sock.groupMetadata(chatId);
      const participants = groupMetadata.participants;
      const mentions = participants.map(p => p.id);
      
      let text = `╭───「 📢 *ANNOUNCEMENT* 」───╮\n│\n`;
      text += `│ 📝 ${args.join(' ') || 'Hello everyone!'}\n│\n`;
      text += `│ 👥 *${participants.length}* members:\n│ `;
      text += participants.map((p, i) => {
        const emojis = ['👤', '👥', '🧑', '👨', '👩'];
        return `${emojis[i % 5]} @${p.id.split('@')[0]}`;
      }).join(' ');
      text += `\n│\n╰───「 *Bot SaaS* 」───╯`;

      await sock.sendMessage(chatId, { text, mentions });
    }
  },
  {
    name: 'hidetag',
    description: 'Tag everyone invisibly',
    category: 'group',
    groupOnly: true,
    cooldown: 15,
    async execute(sock, msg, args) {
      const chatId = msg.key.remoteJid;
      const groupMetadata = await sock.groupMetadata(chatId);
      const mentions = groupMetadata.participants.map(p => p.id);
      
      await sock.sendMessage(chatId, {
        text: args.join(' ') || '👋 Hey everyone!',
        mentions
      });
    }
  },
  {
    name: 'promote',
    description: 'Promote user to admin',
    category: 'group',
    groupOnly: true,
    adminOnly: true,
    usage: '.promote @user',
    cooldown: 10,
    async execute(sock, msg, args) {
      const chatId = msg.key.remoteJid;
      if (!args[0]) return await sock.sendMessage(chatId, { text: 'Tag a user!' });
      
      const user = args[0].replace(/[^0-9]/g, '') + '@s.whatsapp.net';
      await sock.groupParticipantsUpdate(chatId, [user], 'promote');
      await sock.sendMessage(chatId, { text: `✅ Promoted @${user.split('@')[0]}`, mentions: [user] });
    }
  },
  {
    name: 'demote',
    description: 'Demote admin to member',
    category: 'group',
    groupOnly: true,
    adminOnly: true,
    usage: '.demote @user',
    cooldown: 10,
    async execute(sock, msg, args) {
      const chatId = msg.key.remoteJid;
      if (!args[0]) return await sock.sendMessage(chatId, { text: 'Tag a user!' });
      
      const user = args[0].replace(/[^0-9]/g, '') + '@s.whatsapp.net';
      await sock.groupParticipantsUpdate(chatId, [user], 'demote');
      await sock.sendMessage(chatId, { text: `✅ Demoted @${user.split('@')[0]}`, mentions: [user] });
    }
  },
  {
    name: 'kick',
    description: 'Remove user from group',
    category: 'group',
    groupOnly: true,
    adminOnly: true,
    usage: '.kick @user',
    cooldown: 10,
    async execute(sock, msg, args) {
      const chatId = msg.key.remoteJid;
      if (!args[0]) return await sock.sendMessage(chatId, { text: 'Tag a user!' });
      
      const user = args[0].replace(/[^0-9]/g, '') + '@s.whatsapp.net';
      await sock.groupParticipantsUpdate(chatId, [user], 'remove');
      await sock.sendMessage(chatId, { text: `👢 Kicked @${user.split('@')[0]}`, mentions: [user] });
    }
  },
  {
    name: 'add',
    description: 'Add user to group',
    category: 'group',
    groupOnly: true,
    adminOnly: true,
    usage: '.add <number>',
    cooldown: 10,
    async execute(sock, msg, args) {
      const chatId = msg.key.remoteJid;
      if (!args[0]) return await sock.sendMessage(chatId, { text: 'Provide a number!' });
      
      const user = args[0].replace(/[^0-9]/g, '') + '@s.whatsapp.net';
      await sock.groupParticipantsUpdate(chatId, [user], 'add');
      await sock.sendMessage(chatId, { text: `✅ Added @${user.split('@')[0]}`, mentions: [user] });
    }
  },
  {
    name: 'groupinfo',
    description: 'Show group information',
    category: 'group',
    groupOnly: true,
    aliases: ['ginfo'],
    cooldown: 10,
    async execute(sock, msg) {
      const chatId = msg.key.remoteJid;
      const metadata = await sock.groupMetadata(chatId);
      
      const text = `╭───「 👥 *GROUP INFO* 」───╮
│
│ 📝 *Name:* ${metadata.subject}
│ 👤 *Creator:* @${metadata.owner?.split('@')[0] || 'Unknown'}
│ 👥 *Members:* ${metadata.participants.length}
│ 🕐 *Created:* ${new Date(metadata.creation * 1000).toLocaleDateString()}
│ 📝 *Description:* ${metadata.desc || 'No description'}
│
╰──────────────────────╯`;
      
      await sock.sendMessage(chatId, { text, mentions: metadata.participants.map(p => p.id) });
    }
  },
  {
    name: 'link',
    description: 'Get group invite link',
    category: 'group',
    groupOnly: true,
    adminOnly: true,
    aliases: ['invitelink'],
    cooldown: 10,
    async execute(sock, msg) {
      const chatId = msg.key.remoteJid;
      const code = await sock.groupInviteCode(chatId);
      await sock.sendMessage(chatId, { 
        text: `🔗 *Group Invite Link:*\n\nhttps://chat.whatsapp.com/${code}\n\n⚠️ Don't share with strangers!` 
      });
    }
  },
  {
    name: 'revoke',
    description: 'Revoke group invite link',
    category: 'group',
    groupOnly: true,
    adminOnly: true,
    cooldown: 10,
    async execute(sock, msg) {
      const chatId = msg.key.remoteJid;
      await sock.groupRevokeInvite(chatId);
      await sock.sendMessage(chatId, { text: '✅ Invite link revoked! Old link is now invalid.' });
    }
  },
  {
    name: 'setname',
    description: 'Change group name',
    category: 'group',
    groupOnly: true,
    adminOnly: true,
    usage: '.setname <new name>',
    cooldown: 10,
    async execute(sock, msg, args) {
      const chatId = msg.key.remoteJid;
      if (!args.length) return await sock.sendMessage(chatId, { text: 'Provide a name!' });
      
      await sock.groupUpdateSubject(chatId, args.join(' '));
      await sock.sendMessage(chatId, { text: `✅ Group name changed to: *${args.join(' ')}*` });
    }
  },
  {
    name: 'setdesc',
    description: 'Change group description',
    category: 'group',
    groupOnly: true,
    adminOnly: true,
    usage: '.setdesc <description>',
    cooldown: 10,
    async execute(sock, msg, args) {
      const chatId = msg.key.remoteJid;
      if (!args.length) return await sock.sendMessage(chatId, { text: 'Provide a description!' });
      
      await sock.groupUpdateDescription(chatId, args.join(' '));
      await sock.sendMessage(chatId, { text: '✅ Group description updated!' });
    }
  },
  {
    name: 'announce',
    description: 'Toggle group announcements (only admins can send)',
    category: 'group',
    groupOnly: true,
    adminOnly: true,
    aliases: ['announcement'],
    cooldown: 10,
    async execute(sock, msg) {
      const chatId = msg.key.remoteJid;
      await sock.groupSettingUpdate(chatId, 'announcement');
      await sock.sendMessage(chatId, { text: '🔒 Group is now announcement only (admins only can send).' });
    }
  },
  {
    name: 'everyone',
    description: 'Unlock group (everyone can send)',
    category: 'group',
    groupOnly: true,
    adminOnly: true,
    cooldown: 10,
    async execute(sock, msg) {
      const chatId = msg.key.remoteJid;
      await sock.groupSettingUpdate(chatId, 'not_announcement');
      await sock.sendMessage(chatId, { text: '🔓 Everyone can now send messages.' });
    }
  },
  {
    name: 'antilink',
    description: 'Toggle anti-link protection',
    category: 'group',
    groupOnly: true,
    adminOnly: true,
    cooldown: 10,
    async execute(sock, msg) {
      // Placeholder for anti-link logic
      await sock.sendMessage(msg.key.remoteJid, { text: '⚠️ Anti-link feature coming soon!' });
    }
  },
  {
    name: 'welcome',
    description: 'Toggle welcome messages',
    category: 'group',
    groupOnly: true,
    adminOnly: true,
    cooldown: 10,
    async execute(sock, msg) {
      await sock.sendMessage(msg.key.remoteJid, { text: '👋 Welcome messages toggled!' });
    }
  }
];
