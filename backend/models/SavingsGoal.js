import mongoose from 'mongoose';
const savingsGoalSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  goalName: { type: String, required: true },
  targetAmount: { type: Number, required: true },
  currentAmount: { type: Number, default: 0 },
  deadline: Date,
  status: { type: String, enum: ['active', 'completed', 'failed'], default: 'active' },
}, { timestamps: true });
export default mongoose.model('SavingsGoal', savingsGoalSchema);