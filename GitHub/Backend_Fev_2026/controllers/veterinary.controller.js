const VeterinaryRecord = require('../models/VeterinaryRecord.model');

// Get all veterinary records for current user
const getRecords = async (req, res) => {
  try {
    const records = await VeterinaryRecord.find({ userId: req.user.id })
      .sort({ visitDate: -1 })
      .populate('userId', 'name email');

    res.json({
      success: true,
      count: records.length,
      data: records
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'Error fetching veterinary records'
    });
  }
};

// Get upcoming visits for current user
const getUpcoming = async (req, res) => {
  try {
    const upcoming = await VeterinaryRecord.find({
      userId: req.user.id,
      nextVisit: { $gt: new Date() },
      status: 'active'
    }).sort({ nextVisit: 1 });

    res.json({
      success: true,
      count: upcoming.length,
      data: upcoming
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'Error fetching upcoming visits'
    });
  }
};

module.exports = {
  getRecords,
  getUpcoming
};
