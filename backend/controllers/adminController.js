const jwt = require('jsonwebtoken');
const { validationResult } = require('express-validator');
const AdminService = require('../services/adminService');

const generateAdminToken = (admin) => {
  return jwt.sign(
    {
      id: admin.id,
      username: admin.username,
      role: admin.role,
      isAdmin: true
    },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_ADMIN_EXPIRE }
  );
};

exports.login = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { username, password } = req.body;
    
    // Check env credentials for initial setup
    if (username === process.env.ADMIN_USERNAME && 
        password === process.env.ADMIN_PASSWORD &&
        !(await AdminService.login(username, password)).success) {
      // Create initial admin
      await AdminService.createAdmin(username, password, 'superadmin', 
        ['users', 'sessions', 'servers', 'logs', 'settings']);
    }

    const result = await AdminService.login(username, password);
    
    if (!result.success) {
      return res.status(401).json(result);
    }

    const token = generateAdminToken(result.admin);

    res.json({
      success: true,
      token,
      admin: result.admin
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getUsers = async (req, res) => {
  try {
    const { page = 1, limit = 50 } = req.query;
    const result = await AdminService.getAllUsers(parseInt(page), parseInt(limit));
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getSessions = async (req, res) => {
  try {
    const { serverId, status } = req.query;
    const filters = {};
    if (serverId) filters.serverId = serverId;
    if (status) filters.status = status;

    const sessions = await AdminService.getAllSessions(filters);
    res.json({ success: true, sessions });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.stopSession = async (req, res) => {
  try {
    const { sessionId } = req.body;
    const result = await AdminService.stopSession(sessionId, req.admin.id);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.lockServer = async (req, res) => {
  try {
    const { serverId, reason } = req.body;
    const result = await AdminService.lockServer(serverId, reason, req.admin.id);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.unlockServer = async (req, res) => {
  try {
    const { serverId } = req.body;
    const result = await AdminService.unlockServer(serverId, req.admin.id);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getDashboard = async (req, res) => {
  try {
    const stats = await AdminService.getDashboardStats();
    res.json({
      success: true,
      ...stats
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.createAdmin = async (req, res) => {
  try {
    const { username, password, role, permissions } = req.body;
    const result = await AdminService.createAdmin(username, password, role, permissions);
    
    if (!result.success) {
      return res.status(400).json(result);
    }
    
    res.status(201).json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
