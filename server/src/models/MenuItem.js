import mongoose from 'mongoose';

const menuItemSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  description: { type: String, default: '' },
  category: { type: String, required: true, index: true },
  price: { type: Number, required: true, min: 0 },
  image: { type: String, default: '' },
  isVeg: { type: Boolean, default: true },
  available: { type: Boolean, default: true },
  featured: { type: Boolean, default: false },
}, { timestamps: true });

menuItemSchema.index({ name: 'text', description: 'text', category: 'text' });
export default mongoose.model('MenuItem', menuItemSchema);
