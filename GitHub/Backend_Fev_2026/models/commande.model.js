// models/commande.model.js
const mongoose = require('mongoose');

const commandeSchema = new mongoose.Schema({
  client: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Client',
    required: true
  },
  produits: [{
    produit: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Produit'
    },
    quantite: {
      type: Number,
      required: true,
      min: 1
    },
    prix: Number
  }],
  animaux: [{
    animal: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Animal'
    },
    quantite: {
      type: Number,
      required: true,
      min: 1
    },
    prix: Number
  }],
  montantTotal: {
    type: Number,
    required: true,
    min: 0
  },
  statut: {
    type: String,
    enum: ['en_attente', 'confirmée', 'en_préparation', 'expédiée', 'livrée', 'annulée'],
    default: 'en_attente'
  },
  modePaiement: {
    type: String,
    enum: ['carte', 'paypal', 'espèces', 'virement'],
    required: true
  },
  adresseLivraison: {
    rue: String,
    ville: String,
    codePostal: String,
    pays: String
  },
  livreur: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Livreur'
  },
  dateLivraison: Date,
  notes: String,
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

commandeSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Commande', commandeSchema);