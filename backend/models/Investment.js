import mongoose from 'mongoose';
const investmentSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  assetName: { type: String, required: true },
  assetType: { type: String, enum: ['stock', 'crypto', 'savings', 'business'], required: true },
  amountInvested: { type: Number, required: true },
  currentValue: { type: Number, required: true },
  profitLoss: { type: Number, default: 0 },
  purchaseDate: Date,
}, { timestamps: true });
export default mongoose.model('Investment', investmentSchema);