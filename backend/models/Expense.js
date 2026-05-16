import mongoose from 'mongoose';
const expenseSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  amount: { type: Number, required: true },
  category: String,
  paymentMethod: String,
  date: { type: Date, default: Date.now },
  note: String,
  receiptUrl: String,
  isRecurring: { type: Boolean, default: false },
  frequency: { type: String, enum: ['daily', 'weekly', 'monthly', 'yearly'] },
}, { timestamps: true });
export default mongoose.model('Expense', expenseSchema);