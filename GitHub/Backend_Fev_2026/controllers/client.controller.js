// controllers/client.controller.js
const getProfile = (req, res) => {
  res.status(200).json({ success: true, message: 'Get client profile - working', data: { id: 1, name: 'Test Client' } });
};

const updateProfile = (req, res) => {
  res.status(200).json({ success: true, message: 'Update client profile - working', data: req.body });
};

const uploadPhoto = (req, res) => {
  res.status(200).json({ success: true, message: 'Upload client photo - working' });
};

module.exports = {
  getProfile,
  updateProfile,
  uploadPhoto
};