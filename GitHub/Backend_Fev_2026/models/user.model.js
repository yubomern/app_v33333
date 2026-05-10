const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { 
    type: String, 
    required: [true, 'Name is required'],
    trim: true 
  },
  email: { 
    type: String, 
    required: [true, 'Email is required'], 
    unique: true,
    lowercase: true,
    trim: true
  },
  password: { 
    type: String, 
    required: [true, 'Password is required'],
    minlength: 6
  },
  role: { 
    type: String, 
    enum: ['admin', 'livreur', 'client'], 
    default: 'client' 
  },
  phone: { 
    type: String, 
    trim: true 
  },
  address: { 
    type: String, 
    trim: true 
  },
  // Client-specific fields
  petType: {
    type: String,
    enum: ['dog', 'cat', 'bird', 'fish', 'rabbit', 'other']
  },
  petAge: {
    type: Number,
    min: 0,
    max: 50
  },
  preferences: [{
    type: String,
    trim: true
  }],
  favoriteCategories: [{
    type: String,
    trim: true
  }],
  profileComplete: {
    type: Boolean,
    default: false
  }
}, { 
  timestamps: true 
});

module.exports = mongoose.model('User', userSchema);
