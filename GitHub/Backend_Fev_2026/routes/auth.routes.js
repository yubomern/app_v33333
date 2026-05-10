const express = require('express');
const router = express.Router();

const { register, login } = require('../controllers/authController.js');

const { protect } = require('../middlewares/authMiddleware');

router.post('/register', register);
router.post('/login', login);
// Profile moved to /api/users/profile
// router.get('/profile', protect, getProfile);

module.exports = router;
