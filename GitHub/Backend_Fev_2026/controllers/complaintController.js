const Complaint = require('../models/Complaint');
const { protect } = require('../middlewares/authMiddleware');

let complaintsMemory = [];

const getComplaints = async (req, res) => {
  try {
    let complaints;
    if (Complaint) {
      complaints = await Complaint.find().populate('userId');
    } else {
      complaints = complaintsMemory;
    }
    res.json({ success: true, complaints });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const createComplaint = async (req, res) => {
  try {
    const complaintData = { ...req.body, userId: req.user.id };
    let complaint;
    if (Complaint) {
      complaint = new Complaint(complaintData);
      await complaint.save();
    } else {
      complaint = { _id: `complaint-${Date.now()}`, ...complaintData };
      complaintsMemory.push(complaint);
    }
    res.status(201).json({ success: true, complaint });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

module.exports = { getComplaints, createComplaint };
