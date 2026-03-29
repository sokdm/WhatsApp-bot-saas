const { User, Session, Server, Admin, Log } = require('../models');
const WhatsAppService = require('./whatsappService');
const logger = require('../config/logger');

class AdminService {
  async login(username, password) {
    const admin = await Admin.findOne({ username, isActive: true });
    
    if (!admin || !(await admin.comparePassword(password))) {
      return { success: false, error: 'Invalid credentials' };
    }

    admin.lastLogin = new Date();
    await admin.save();

    return { 
      success: true, 
      admin: {
        id: admin._id,
        username: admin.username,
        role: admin.role,
        permissions: admin.permissions
      }
    };
  }

  async getAllUsers(page = 1, limit = 50) {
    const skip = (page - 1) * limit;
    
    const [users, total] = await Promise.all([
      User.find()
        .select('-password')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),
      User.countDocuments()
    ]);

    return {
      users,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    };
  }

  async getAllSessions(filters = {}) {
    return await Session.find(filters)
      .populate('userId', 'name phoneNumber')
      .sort({ updatedAt: -1 });
  }

  async stopSession(sessionId, adminId) {
    try {
      const session = await Session.findById(sessionId);
      if (!session) return { success: false, error: 'Session not found' };

      await WhatsAppService.disconnectUser(session.phoneNumber, session.serverId);
      
      await Log.create({
        type: 'system',
        category: 'admin',
        message: `Admin stopped session: ${session.phoneNumber}`,
        serverId: session.serverId,
        metadata: { adminId, sessionId }
      });

      return { success: true, message: 'Session stopped successfully' };
    } catch (error) {
      logger.error('Stop Session Error:', error);
      return { success: false, error: error.message };
    }
  }

  async lockServer(serverId, reason, adminId) {
    try {
      const server = await Server.findOneAndUpdate(
        { serverId },
        {
          isLocked: true,
          lockReason: reason,
          lockedBy: adminId,
          lockedAt: new Date(),
          status: 'locked'
        },
        { new: true }
      );

      if (!server) {
        // Create if not exists
        await Server.create({
          serverId,
          name: serverId,
          isLocked: true,
          lockReason: reason,
          lockedBy: adminId,
          lockedAt: new Date(),
          status: 'locked'
        });
      }

      // Disconnect all sessions on this server
      const sessions = await Session.find({ serverId, isActive: true });
      for (const session of sessions) {
        await WhatsAppService.disconnectUser(session.phoneNumber, serverId);
      }

      await Log.create({
        type: 'system',
        category: 'admin',
        message: `Server locked: ${serverId}`,
        serverId,
        metadata: { reason, adminId }
      });

      return { success: true, message: 'Server locked successfully' };
    } catch (error) {
      logger.error('Lock Server Error:', error);
      return { success: false, error: error.message };
    }
  }

  async unlockServer(serverId, adminId) {
    const server = await Server.findOneAndUpdate(
      { serverId },
      {
        isLocked: false,
        lockReason: null,
        lockedBy: null,
        lockedAt: null,
        status: 'active'
      },
      { new: true }
    );

    if (!server) {
      return { success: false, error: 'Server not found' };
    }

    await Log.create({
      type: 'system',
      category: 'admin',
      message: `Server unlocked: ${serverId}`,
      serverId,
      metadata: { adminId }
    });

    return { success: true, message: 'Server unlocked' };
  }

  async getDashboardStats() {
    const [
      totalUsers,
      activeUsers,
      totalSessions,
      activeSessions,
      servers,
      recentLogs
    ] = await Promise.all([
      User.countDocuments(),
      User.countDocuments({ isActive: true }),
      Session.countDocuments(),
      Session.countDocuments({ status: 'connected' }),
      Server.find(),
      Log.find().sort({ createdAt: -1 }).limit(20)
    ]);

    return {
      stats: {
        totalUsers,
        activeUsers,
        totalSessions,
        activeSessions,
        serverCount: servers.length
      },
      servers,
      recentLogs
    };
  }

  async createAdmin(username, password, role = 'admin', permissions = []) {
    try {
      const admin = await Admin.create({
        username,
        password,
        role,
        permissions
      });
      
      return { 
        success: true, 
        admin: {
          id: admin._id,
          username: admin.username,
          role: admin.role
        }
      };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }
}

module.exports = new AdminService();
