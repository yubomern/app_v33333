// routes/livreur.routes.js
const express = require('express');
const router = express.Router();
const {
  getAllLivreurs,
  getLivreurById,
  createLivreur,
  updateLivreur,
  deleteLivreur,
  uploadLivreurPhoto
} = require('../controllers/livreur.controller');
const { protect } = require('../middlewares/authMiddleware');
const { authorize } = require('../middlewares/roleMiddleware');
const upload = require('../middlewares/uploadfile');

// Routes publiques
router.get('/', getAllLivreurs);
router.get('/:id', getLivreurById);

// Routes admin
router.post('/', protect, authorize('admin'), createLivreur);
router.put('/:id', protect, authorize('admin'), updateLivreur);
router.delete('/:id', protect, authorize('admin'), deleteLivreur);
router.post('/:id/upload', protect, authorize('admin'), upload.single('livreurPhoto'), uploadLivreurPhoto);

module.exports = router;