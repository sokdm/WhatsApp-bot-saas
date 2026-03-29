const { validationResult } = require('express-validator');
const WhatsAppService = require('../services/whatsappService');
const { Session, User } = require('../models');

exports.connect = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { phoneNumber, countryCode, server } = req.body;

    const result = await WhatsAppService.connectUser(
      phoneNumber,
      countryCode,
      server || process.env.SERVER_ID || 'server-1'
    );

    if (!result.success) {
      return res.status(400).json(result);
    }

    res.json({
      success: true,
      message: result.message,
      pairingCode: result.code,
      instructions: 'Open WhatsApp > Settings > Linked Devices > Link with Phone Number'
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.disconnect = async (req, res) => {
  try {
    const { phoneNumber, serverId } = req.body;
    
    const result = await WhatsAppService.disconnectUser(
      phoneNumber,
      serverId || process.env.SERVER_ID
    );

    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getStatus = async (req, res) => {
  try {
    const { phoneNumber, serverId } = req.params;
    
    const status = await WhatsAppService.getUserStatus(
      phoneNumber,
      serverId || process.env.SERVER_ID
    );

    if (!status) {
      return res.status(404).json({ error: 'Session not found' });
    }

    res.json({
      success: true,
      status
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getMySessions = async (req, res) => {
  try {
    const sessions = await Session.find({ 
      userId: req.user.id 
    }).sort({ createdAt: -1 });

    res.json({
      success: true,
      sessions
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.updateSettings = async (req, res) => {
  try {
    const { autoReply, aiSettings } = req.body;
    
    const user = await User.findByIdAndUpdate(
      req.user.id,
      { autoReply, aiSettings },
      { new: true }
    );

    res.json({
      success: true,
      settings: {
        autoReply: user.autoReply,
        aiSettings: user.aiSettings
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
