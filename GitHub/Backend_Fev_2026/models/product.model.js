const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Product name is required'],
    trim: true
  },
  description: {
    type: String,
    trim: true
  },
  price: {
    type: Number,
    required: [true, 'Price is required'],
    min: 0
  },
  category: {
    type: String,
    enum: ['food', 'toy', 'care', 'accessory', 'health'],
    required: true
  },
  stockQuantity: {
    type: Number,
    min: 0,
    default: 0
  },
  image: {
    type: String,
    trim: true
  },
  brand: {
    type: String,
    trim: true
  },
  forPetType: {
    type: [String],
    enum: ['dog', 'cat', 'bird', 'fish', 'rabbit', 'other']
  }
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);

