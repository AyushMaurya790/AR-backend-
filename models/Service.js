const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema({
  icon: {
    type: String,
    required: true
  },
  emoji: {
    type: String,
    default: '🚀'
  },
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  image: {
    type: String,
    default: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800'
  },
  gradient: {
    type: String,
    default: 'from-blue-50 to-indigo-50'
  },
  price: {
    type: String,
    required: true
  },
  duration: {
    type: String,
    default: '2-3 weeks'
  },
  features: [{
    type: String
  }],
  popular: {
    type: Boolean,
    default: false
  },
  order: {
    type: Number,
    default: 0
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Service', serviceSchema);
