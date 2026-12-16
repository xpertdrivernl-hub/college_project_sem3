import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  items: [{
    menuItem: { type: mongoose.Schema.Types.ObjectId, ref: 'MenuItem' },
    name: { type: String, required: true },
    quantity: { type: Number, required: true, min: 1 },
    unitPrice: { type: Number, required: true, min: 0 },
    isVeg: { type: Boolean, default: true },
  }],
  total: { type: Number, required: true, min: 0 },
  deliveryType: { type: String, enum: ['dine-in', 'home-delivery'], required: true },
  tableNumber: { type: String, trim: true },
  address: { type: String, trim: true },
  phone: { type: String, trim: true, required: true },
  customerNote: { type: String, trim: true, maxlength: 500, default: '' },
  status: { type: String, enum: ['queued', 'preparing', 'ready', 'out-for-delivery', 'served', 'delivered', 'cancelled'], default: 'queued', index: true },
  progress: { type: Number, min: 0, max: 100, default: 10 },
  updates: [{ message: { type: String, required: true }, createdAt: { type: Date, default: Date.now }, author: { type: String, default: 'Bong Food kitchen' } }],
}, { timestamps: true });

orderSchema.index({ createdAt: -1 });
export default mongoose.model('Order', orderSchema);
