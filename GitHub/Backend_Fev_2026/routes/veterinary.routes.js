const express = require('express');
const router = express.Router();
const { protect } = require('../middlewares/authMiddleware');
const { getRecords, getUpcoming } = require('../controllers/veterinary.controller');

// GET /api/veterinary - Get all records for current user
router.get('/', protect, getRecords);

// GET /api/veterinary/upcoming/all - Get upcoming visits
router.get('/upcoming/all', protect, getUpcoming);

module.exports = router;

