// routes/animal.routes.js
const express = require('express');
const router = express.Router();

// Route de test
router.get('/test', (req, res) => {
  res.json({ message: 'Animals route is working' });
});

// Importer les contrôleurs (à créer)
// const { getAllAnimals, getAnimalById } = require('../controllers/animal.controller');

// router.get('/', getAllAnimals);
// router.get('/:id', getAnimalById);

module.exports = router;
