import mongoose from 'mongoose';
const transactionSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  type: { type: String, enum: ['income', 'expense'], required: true },
  amount: { type: Number, required: true },
  category: String,
  description: String,
  date: { type: Date, default: Date.now },
  referenceId: { type: mongoose.Schema.Types.ObjectId },
}, { timestamps: true });
export default mongoose.model('Transaction', transactionSchema);