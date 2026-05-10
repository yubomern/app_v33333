// models/livreur.model.js
const mongoose = require('mongoose');

const livreurSchema = new mongoose.Schema({
  nom: {
    type: String,
    required: true,
    trim: true
  },
  prenom: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true
  },
  telephone: {
    type: String,
    required: true
  },
  photo: {
    type: String,
    default: 'default-livreur.jpg'
  },
  vehicule: {
    type: String,
    enum: ['moto', 'voiture', 'vélo', 'scooter'],
    required: true
  },
  immatriculation: String,
  disponibilite: {
    type: Boolean,
    default: true
  },
  zoneLivraison: [String],
  commandesLivrees: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Commande'
  }],
  noteMoyenne: {
    type: Number,
    default: 0,
    min: 0,
    max: 5
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Livreur', livreurSchema);