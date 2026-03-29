const mongoose = require('mongoose');

const serverSchema = new mongoose.Schema({
  serverId: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  host: { type: String },
  port: { type: Number },
  status: { 
    type: String, 
    enum: ['active', 'maintenance', 'locked', 'offline'], 
    default: 'active' 
  },
  maxUsers: { type: Number, default: 100 },
  currentUsers: { type: Number, default: 0 },
  region: { type: String },
  isLocked: { type: Boolean, default: false },
  lockReason: { type: String },
  lockedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'Admin' },
  lockedAt: { type: Date },
  stats: {
    totalSessions: { type: Number, default: 0 },
    activeSessions: { type: Number, default: 0 },
    cpuUsage: { type: Number, default: 0 },
    memoryUsage: { type: Number, default: 0 }
  }
}, { timestamps: true });

module.exports = mongoose.model('Server', serverSchema);
