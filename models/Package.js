const mongoose = require('mongoose');

const packageSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  subtitle: {
    type: String,
    default: 'Perfect for startups'
  },
  price: {
    type: String,
    required: true
  },
  currency: {
    type: String,
    default: 'INR'
  },
  originalPrice: {
    type: String
  },
  discount: {
    type: String
  },
  popular: {
    type: Boolean,
    default: false
  },
  icon: {
    type: String,
    default: 'Star'
  },
  gradient: {
    type: String,
    default: 'from-blue-50 to-indigo-50'
  },
  image: {
    type: String,
    default: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800'
  },
  features: [{
    type: String
  }],
  setupTime: {
    type: String,
    default: '2-3 weeks'
  },
  support: {
    type: String,
    default: 'Email Support'
  },
  description: {
    type: String,
    default: ''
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

module.exports = mongoose.model('Package', packageSchema);
