const express = require('express');
const router = express.Router();
const { protect } = require('../middlewares/authMiddleware');
const { getProfile, updateProfile } = require('../controllers/users.controller');

// GET /api/users/profile - Get current user profile
router.get('/profile', protect, getProfile);

// PUT /api/users/profile - Update current user profile
router.put('/profile', protect, updateProfile);

module.exports = router;

