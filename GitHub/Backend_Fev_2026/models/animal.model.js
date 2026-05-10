// models/animal.model.js
const mongoose = require('mongoose');

const animalSchema = new mongoose.Schema({
  nom: {
    type: String,
    required: [true, 'Le nom est requis'],
    trim: true
  },
  espece: {
    type: String,
    required: [true, 'L\'espèce est requise'],
    enum: ['chien', 'chat', 'oiseau', 'poisson', 'rongeur', 'reptile', 'autre']
  },
  race: {
    type: String,
    trim: true
  },
  age: {
    type: Number,
    min: 0,
    max: 50
  },
  description: {
    type: String,
    maxlength: 500
  },
  prix: {
    type: Number,
    required: [true, 'Le prix est requis'],
    min: 0
  },
  stock: {
    type: Number,
    default: 1,
    min: 0
  },
  photo: {
    type: String,
    default: 'default-animal.jpg'
  },
  disponible: {
    type: Boolean,
    default: true
  },
  vaccinations: [{
    nom: String,
    date: Date,
    prochaineDate: Date
  }],
  antecedentsMedicaux: {
    type: String,
    default: ''
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Middleware pour mettre à jour updatedAt
animalSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Animal', animalSchema);