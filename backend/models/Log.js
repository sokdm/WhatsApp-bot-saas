const mongoose = require('mongoose');

const logSchema = new mongoose.Schema({
  type: { 
    type: String, 
    enum: ['info', 'error', 'warn', 'command', 'auth', 'system'],
    required: true 
  },
  category: { type: String },
  message: { type: String, required: true },
  metadata: { type: Object },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  phoneNumber: { type: String },
  serverId: { type: String },
  ip: { type: String },
  userAgent: { type: String }
}, { timestamps: true });

logSchema.index({ createdAt: -1 });
logSchema.index({ type: 1, category: 1 });

module.exports = mongoose.model('Log', logSchema);
