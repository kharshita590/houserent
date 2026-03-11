const mongoose = require('mongoose');

const propertySchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Title is required'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Description is required']
  },
  type: {
    type: String,
    enum: ['apartment', 'house', 'villa', 'studio', 'condo', 'townhouse'],
    required: true
  },
  price: {
    type: Number,
    required: [true, 'Price is required']
  },
  priceType: {
    type: String,
    enum: ['monthly', 'weekly', 'daily'],
    default: 'monthly'
  },
  location: {
    address: { type: String, required: true },
    city: { type: String, required: true },
    state: { type: String, required: true },
    zipCode: { type: String },
    country: { type: String, default: 'India' },
    coordinates: {
      lat: Number,
      lng: Number
    }
  },
  features: {
    bedrooms: { type: Number, default: 1 },
    bathrooms: { type: Number, default: 1 },
    area: { type: Number },
    furnished: { type: Boolean, default: false },
    parking: { type: Boolean, default: false },
    petFriendly: { type: Boolean, default: false }
  },
  amenities: [String],
  images: [String],
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected', 'rented'],
    default: 'pending'
  },
  isAvailable: {
    type: Boolean,
    default: true
  },
  views: {
    type: Number,
    default: 0
  }
}, { timestamps: true });

propertySchema.index({ 'location.city': 1, price: 1, type: 1 });

module.exports = mongoose.model('Property', propertySchema);
