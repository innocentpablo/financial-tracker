import mongoose from 'mongoose';
const incomeSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  amount: { type: Number, required: true },
  source: String,
  category: String,
  date: { type: Date, default: Date.now },
  note: String,
  isRecurring: { type: Boolean, default: false },
  frequency: { type: String, enum: ['daily', 'weekly', 'monthly', 'yearly'] },
}, { timestamps: true });
export default mongoose.model('Income', incomeSchema);