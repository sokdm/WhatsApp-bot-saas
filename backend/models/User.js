const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  phoneNumber: { type: String, required: true, unique: true },
  countryCode: { type: String, required: true },
  name: { type: String },
  email: { type: String, unique: true, sparse: true },
  password: { type: String },
  server: { type: String, default: 'server-1' },
  isActive: { type: Boolean, default: true },
  isBanned: { type: Boolean, default: false },
  autoReply: { type: Boolean, default: false },
  aiSettings: {
    personality: { type: String, default: 'friendly' },
    responseDelay: { type: Number, default: 1000 },
    customPrompt: { type: String }
  },
  usage: {
    messagesSent: { type: Number, default: 0 },
    commandsUsed: { type: Number, default: 0 },
    lastActive: { type: Date, default: Date.now }
  },
  subscription: {
    plan: { type: String, enum: ['free', 'basic', 'premium'], default: 'free' },
    expiresAt: { type: Date }
  }
}, { timestamps: true });

userSchema.pre('save', async function(next) {
  // Generate a unique email if not provided to avoid null unique constraint
  if (!this.email) {
    this.email = `${this.phoneNumber}@bot.local`;
  }
  
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

userSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model('User', userSchema);
