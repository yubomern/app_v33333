// routes/client.routes.js
const express = require('express');
const router = express.Router();
const { getProfile, updateProfile, uploadPhoto } = require('../controllers/client.controller');
const { protect } = require('../middlewares/authMiddleware');
const upload = require('../middlewares/uploadfile');

router.get('/profile', protect, getProfile);
router.put('/profile', protect, updateProfile);
router.post('/upload-photo', protect, upload.single('clientPhoto'), uploadPhoto);

module.exports = router;