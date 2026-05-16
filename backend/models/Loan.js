import mongoose from 'mongoose';
const loanSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  personName: String,
  type: { type: String, enum: ['borrowed', 'lent'], required: true },
  amount: { type: Number, required: true },
  dueDate: Date,
  status: { type: String, enum: ['paid', 'unpaid'], default: 'unpaid' },
  note: String,
}, { timestamps: true });
export default mongoose.model('Loan', loanSchema);