const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    trim: true
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  category: {
    type: String,
    trim: true,
    default: 'General'
  },
  stock:{type: Number, required: true, default: 0, min: 0},
  available: {
    type: Boolean,
    default: true
  }
}, { timestamps: true });

const Product=mongoose.model('Product',productSchema);
module.exports=Product;
