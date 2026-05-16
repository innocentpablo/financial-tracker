import mongoose from 'mongoose';
const billSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  billName: { type: String, required: true },
  amount: { type: Number, required: true },
  dueDate: Date,
  status: { type: String, enum: ['paid', 'unpaid', 'overdue'], default: 'unpaid' },
  isRecurring: { type: Boolean, default: false },
  frequency: String,
}, { timestamps: true });
export default mongoose.model('Bill', billSchema);