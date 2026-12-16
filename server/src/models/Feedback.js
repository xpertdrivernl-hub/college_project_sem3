import mongoose from 'mongoose';

const feedbackSchema = new mongoose.Schema({
  name: { type: String, trim: true, required: true },
  email: { type: String, trim: true, lowercase: true, required: true },
  rating: { type: Number, min: 1, max: 5, required: true },
  category: { type: String, enum: ['Food', 'Delivery', 'Website', 'Service', 'Other'], default: 'Other' },
  message: { type: String, trim: true, required: true, maxlength: 1000 },
}, { timestamps: true });

export default mongoose.model('Feedback', feedbackSchema);
