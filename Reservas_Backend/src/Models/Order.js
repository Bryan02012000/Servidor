const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'UserRestaurant',
    required: true
  },
  items: [
    {
      product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Product',
        required: true
      },
      quantity: {
        type: Number,
        required: true,
        min: 1,
        default: 1
      },
      price: {
        type: Number, // Guardamos el precio al momento del pedido
        required: true
      }
    }
  ],
  total: {
    type: Number,
    required: true
  },
  notes: {
    type: String,
    trim: true
  },
  status: {
    type: String,
    enum: ['pendiente', 'preparando', 'entregado', 'cancelado'],
    default: 'pendiente'
  }
}, { timestamps: true });

const Order=mongoose.model('Order',orderSchema);
module.exports=Order;