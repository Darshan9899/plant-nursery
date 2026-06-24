const mongoose = require('mongoose');

const plantSchema = new mongoose.Schema({
  plantName: {
    type: String,
    required: [true, 'Please provide plant name'],
    trim: true
  },
  category: {
    type: String,
    enum: ['Indoor Plants', 'Outdoor Plants', 'Flower Plants', 'Medicinal Plants', 'Bonsai Plants'],
    required: [true, 'Please select a category']
  },
  price: {
    type: Number,
    required: [true, 'Please provide price'],
    min: [0, 'Price cannot be negative']
  },
  stock: {
    type: Number,
    required: [true, 'Please provide stock'],
    min: [0, 'Stock cannot be negative'],
    default: 0
  },
  image: {
    type: String,
    required: [true, 'Please upload plant image']
  },
  description: {
    type: String,
    required: [true, 'Please provide description']
  },
  careInstructions: {
    watering: String,
    sunlight: String,
    temperature: String,
    humidity: String,
    fertilizer: String
  },
  ratings: {
    type: Number,
    default: 0,
    min: 0,
    max: 5
  },
  numberOfReviews: {
    type: Number,
    default: 0
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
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

module.exports = mongoose.model('Plant', plantSchema);
