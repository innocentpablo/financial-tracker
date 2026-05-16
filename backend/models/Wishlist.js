import mongoose from 'mongoose';
const wishlistSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  itemName: { type: String, required: true },
  price: { type: Number, required: true },
  priority: { type: Number, min: 1, max: 5 },
  savedAmount: { type: Number, default: 0 },
  status: { type: String, enum: ['pending', 'achieved'], default: 'pending' },
}, { timestamps: true });
export default mongoose.model('Wishlist', wishlistSchema);