// controllers/panier.controller.js
const getPanier = (req, res) => {
  res.status(200).json({ success: true, message: 'Get panier - endpoint working' });
};

const addToPanier = (req, res) => {
  res.status(200).json({ success: true, message: 'Add to panier - endpoint working', data: req.body });
};

const removeFromPanier = (req, res) => {
  res.status(200).json({ success: true, message: `Remove from panier - item ${req.params.id}` });
};

const updatePanierItem = (req, res) => {
  res.status(200).json({ success: true, message: `Update panier item ${req.params.id}`, data: req.body });
};

const clearPanier = (req, res) => {
  res.status(200).json({ success: true, message: 'Clear panier - endpoint working' });
};

module.exports = {
  getPanier,
  addToPanier,
  removeFromPanier,
  updatePanierItem,
  clearPanier
};
