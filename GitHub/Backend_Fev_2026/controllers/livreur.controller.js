// controllers/livreur.controller.js
const getAllLivreurs = (req, res) => {
  res.status(200).json({ success: true, message: 'Get all livreurs - endpoint working' });
};

const getLivreurById = (req, res) => {
  res.status(200).json({ success: true, message: `Get livreur ${req.params.id}` });
};

const createLivreur = (req, res) => {
  res.status(201).json({ success: true, message: 'Create livreur - endpoint working', data: req.body });
};

const updateLivreur = (req, res) => {
  res.status(200).json({ success: true, message: `Update livreur ${req.params.id}`, data: req.body });
};

const deleteLivreur = (req, res) => {
  res.status(200).json({ success: true, message: `Delete livreur ${req.params.id}` });
};

const uploadLivreurPhoto = (req, res) => {
  res.status(200).json({ success: true, message: 'Upload livreur photo - endpoint working' });
};

module.exports = {
  getAllLivreurs,
  getLivreurById,
  createLivreur,
  updateLivreur,
  deleteLivreur,
  uploadLivreurPhoto
};