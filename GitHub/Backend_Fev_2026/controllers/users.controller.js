const User = require('../models/user.model');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Get current user profile
const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }
    res.json({
      success: true,
      data: user
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Update current user profile
const updateProfile = async (req, res) => {
  try {
    const allowedUpdates = ['name', 'phone', 'address', 'petType', 'petAge', 'preferences', 'favoriteCategories'];
    const updates = {};

    // Filter allowed fields
    allowedUpdates.forEach(field => {
      if (req.body[field] !== undefined) {
        if (field === 'preferences' || field === 'favoriteCategories') {
          updates[field] = Array.isArray(req.body[field]) ? req.body[field] : req.body[field].split(',').map(s => s.trim()).filter(Boolean);
        } else if (field === 'petAge') {
          updates[field] = req.body[field] ? Number(req.body[field]) : undefined;
        } else {
          updates[field] = req.body[field];
        }
      }
    });

    const user = await User.findByIdAndUpdate(
      req.user.id,
      {
        ...updates,
        profileComplete: true
      },
      { new: true, runValidators: true }
    ).select('-password');

    res.json({
      success: true,
      message: 'Profile updated successfully',
      data: user
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  getProfile,
  updateProfile
};

