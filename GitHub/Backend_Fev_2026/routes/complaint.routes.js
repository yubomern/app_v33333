const express = require('express');
const router = express.Router();
const { getComplaints, createComplaint } = require('../controllers/complaintController');
const { protect } = require('../middlewares/authMiddleware');

router.get('/', getComplaints);
router.post('/', protect, createComplaint);

module.exports = router;
