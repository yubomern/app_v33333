const express = require('express');
const router = express.Router();
const commandeController = require('../controllers/commande.controller');
const { protect } = require('../middlewares/authMiddleware');

router.get('/', protect, commandeController.getClientCommandes);
router.post('/', protect, commandeController.createCommande);

module.exports = router;
