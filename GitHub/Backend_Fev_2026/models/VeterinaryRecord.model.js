const mongoose = require('mongoose');

const veterinaryRecordSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  petName: {
    type: String,
    required: true,
    trim: true
  },
  animalType: {
    type: String,
    enum: ['dog', 'cat', 'bird', 'fish', 'rabbit', 'other'],
    required: true
  },
  visitDate: {
    type: Date,
    required: true
  },
  diagnosis: {
    type: String,
    required: true,
    trim: true
  },
  weight: {
    type: Number,
    min: 0
  },
  temperature: {
    type: Number,
    min: 30,
    max: 45
  },
  treatment: {
    type: String,
    trim: true
  },
  medications: [{
    name: {
      type: String,
      required: true,
      trim: true
    },
    dosage: {
      type: String,
      required: true
    },
    frequency: {
      type: String,
      default: 'daily'
    }
  }],
  vetNotes: {
    type: String,
    trim: true
  },
  nextVisit: {
    type: Date
  },
  status: {
    type: String,
    enum: ['active', 'completed', 'cancelled'],
    default: 'active'
  }
}, { 
  timestamps: true 
});

module.exports = mongoose.model('VeterinaryRecord', veterinaryRecordSchema);

