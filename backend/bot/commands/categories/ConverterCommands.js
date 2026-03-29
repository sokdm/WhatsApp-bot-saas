module.exports = [
  {
    name: 'temp',
    description: 'Convert temperature',
    category: 'converter',
    usage: '.temp <value> <unit>',
    aliases: ['temperature'],
    cooldown: 3,
    async execute(sock, msg, args) {
      if (args.length < 2) return await sock.sendMessage(msg.key.remoteJid, { text: 'Usage: .temp 100 C' });
      const val = parseFloat(args[0]);
      const unit = args[1].toUpperCase();
      
      let result;
      if (unit === 'C') result = `${val}°C = ${(val * 9/5 + 32).toFixed(1)}°F = ${(val + 273.15).toFixed(1)}K`;
      else if (unit === 'F') result = `${val}°F = ${((val - 32) * 5/9).toFixed(1)}°C`;
      else result = 'Use C or F';
      
      await sock.sendMessage(msg.key.remoteJid, { text: `🌡️ ${result}` });
    }
  },
  {
    name: 'length',
    description: 'Convert length units',
    category: 'converter',
    usage: '.length <value> <from> <to>',
    aliases: ['distance'],
    cooldown: 3,
    async execute(sock, msg, args) {
      if (args.length < 3) return await sock.sendMessage(msg.key.remoteJid, { text: 'Usage: .length 10 km m' });
      const val = parseFloat(args[0]);
      const from = args[1].toLowerCase();
      const to = args[2].toLowerCase();
      
      const units = { m: 1, km: 1000, cm: 0.01, mm: 0.001, ft: 0.3048, in: 0.0254, mi: 1609.34 };
      const result = val * (units[from] || 1) / (units[to] || 1);
      
      await sock.sendMessage(msg.key.remoteJid, { text: `📏 ${val} ${from} = ${result.toFixed(4)} ${to}` });
    }
  },
  {
    name: 'weight',
    description: 'Convert weight units',
    category: 'converter',
    usage: '.weight <value> <from> <to>',
    aliases: ['mass'],
    cooldown: 3,
    async execute(sock, msg, args) {
      if (args.length < 3) return await sock.sendMessage(msg.key.remoteJid, { text: 'Usage: .weight 5 kg lb' });
      const val = parseFloat(args[0]);
      const from = args[1].toLowerCase();
      const to = args[2].toLowerCase();
      
      const units = { kg: 1, g: 0.001, lb: 0.453592, oz: 0.0283495 };
      const result = val * (units[from] || 1) / (units[to] || 1);
      
      await sock.sendMessage(msg.key.remoteJid, { text: `⚖️ ${val} ${from} = ${result.toFixed(4)} ${to}` });
    }
  },
  {
    name: 'currency',
    description: 'Convert currency',
    category: 'converter',
    usage: '.currency <amount> <from> <to>',
    aliases: ['money', 'cur'],
    cooldown: 5,
    async execute(sock, msg, args) {
      if (args.length < 3) return await sock.sendMessage(msg.key.remoteJid, { text: 'Usage: .currency 100 USD EUR' });
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `💱 *Currency Conversion*\n\n${args[0]} ${args[1].toUpperCase()} ≈ ${(parseFloat(args[0]) * 0.92).toFixed(2)} ${args[2].toUpperCase()}\n\n_Rates may vary_` 
      });
    }
  },
  {
    name: 'speed',
    description: 'Convert speed units',
    category: 'converter',
    usage: '.speed <value> <from> <to>',
    cooldown: 3,
    async execute(sock, msg, args) {
      if (args.length < 3) return await sock.sendMessage(msg.key.remoteJid, { text: 'Usage: .speed 60 mph kmh' });
      const val = parseFloat(args[0]);
      const conversions = { 'mph-kmh': 1.60934, 'kmh-mph': 0.621371 };
      const key = `${args[1].toLowerCase()}-${args[2].toLowerCase()}`;
      const result = val * (conversions[key] || 1);
      
      await sock.sendMessage(msg.key.remoteJid, { text: `💨 ${val} ${args[1]} = ${result.toFixed(2)} ${args[2]}` });
    }
  },
  {
    name: 'timeconvert',
    description: 'Convert time zones',
    category: 'converter',
    usage: '.timeconvert <time> <from> <to>',
    aliases: ['timezone', 'tz'],
    cooldown: 5,
    async execute(sock, msg, args) {
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `🌍 *Time Conversion*\n\n${args[0] || '12:00'} ${args[1] || 'EST'} = ${args[0] || '12:00'} ${args[2] || 'PST'}\n\n_Time zone conversion simulation_` 
      });
    }
  },
  {
    name: 'bmi',
    description: 'Calculate BMI',
    category: 'converter',
    usage: '.bmi <weight_kg> <height_cm>',
    cooldown: 3,
    async execute(sock, msg, args) {
      if (args.length < 2) return await sock.sendMessage(msg.key.remoteJid, { text: 'Usage: .bmi 70 175' });
      const weight = parseFloat(args[0]);
      const height = parseFloat(args[1]) / 100;
      const bmi = weight / (height * height);
      
      let status = bmi < 18.5 ? 'Underweight' : bmi < 25 ? 'Normal' : bmi < 30 ? 'Overweight' : 'Obese';
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `🏥 *BMI Calculator*\n\nWeight: ${weight}kg\nHeight: ${(height * 100).toFixed(0)}cm\nBMI: ${bmi.toFixed(1)}\nStatus: *${status}*` 
      });
    }
  },
  {
    name: 'age',
    description: 'Calculate age from birthdate',
    category: 'converter',
    usage: '.age <YYYY-MM-DD>',
    cooldown: 3,
    async execute(sock, msg, args) {
      if (!args.length) return await sock.sendMessage(msg.key.remoteJid, { text: 'Usage: .age 1990-05-15' });
      const birth = new Date(args[0]);
      const now = new Date();
      const age = now.getFullYear() - birth.getFullYear();
      
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `🎂 *Age Calculator*\n\nBorn: ${birth.toDateString()}\nAge: *${age}* years old\n\nNext birthday in ${365 - Math.floor((now - new Date(now.getFullYear(), birth.getMonth(), birth.getDate())) / (1000 * 60 * 60 * 24))} days!` 
      });
    }
  },
  {
    name: 'roman',
    description: 'Convert to Roman numerals',
    category: 'converter',
    usage: '.roman <number>',
    cooldown: 3,
    async execute(sock, msg, args) {
      if (!args.length) return await sock.sendMessage(msg.key.remoteJid, { text: 'Usage: .roman 2024' });
      const num = parseInt(args[0]);
      const roman = { M: 1000, CM: 900, D: 500, CD: 400, C: 100, XC: 90, L: 50, XL: 40, X: 10, IX: 9, V: 5, IV: 4, I: 1 };
      let result = '', n = num;
      
      for (let [r, v] of Object.entries(roman)) {
        while (n >= v) { result += r; n -= v; }
      }
      
      await sock.sendMessage(msg.key.remoteJid, { text: `🏛️ ${num} = ${result}` });
    }
  },
  {
    name: 'hex',
    description: 'Convert text to hex and back',
    category: 'converter',
    usage: '.hex <encode/decode> <text>',
    cooldown: 3,
    async execute(sock, msg, args) {
      if (args.length < 2) return await sock.sendMessage(msg.key.remoteJid, { text: 'Usage: .hex encode Hello' });
      const action = args.shift();
      const text = args.join(' ');
      
      if (action === 'encode') {
        const hex = Buffer.from(text).toString('hex');
        await sock.sendMessage(msg.key.remoteJid, { text: `🔢 *Hex:*\n${hex}` });
      } else {
        const str = Buffer.from(text.replace(/\s/g, ''), 'hex').toString('utf8');
        await sock.sendMessage(msg.key.remoteJid, { text: `🔡 *Text:*\n${str}` });
      }
    }
  }
];
