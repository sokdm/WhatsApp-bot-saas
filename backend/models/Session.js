const mongoose = require('mongoose');

const sessionSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  phoneNumber: { type: String, required: true },
  serverId: { type: String, required: true },
  status: { 
    type: String, 
    enum: ['connecting', 'connected', 'disconnected', 'error'], 
    default: 'connecting' 
  },
  pairingCode: { type: String },
  credentials: {
    creds: { type: Object },
    keys: { type: Object }
  },
  socketConfig: {
    version: { type: String },
    browser: { type: String }
  },
  lastPing: { type: Date, default: Date.now },
  isActive: { type: Boolean, default: true }
}, { timestamps: true });

sessionSchema.index({ phoneNumber: 1 });
sessionSchema.index({ serverId: 1, status: 1 });

module.exports = mongoose.model('Session', sessionSchema);
