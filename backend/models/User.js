import mongoose from 'mongoose';
const userSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  profileImage: { type: String, default: '' },
  currency: { type: String, default: 'USD' },
  darkMode: { type: Boolean, default: false },
}, { timestamps: true });
export default mongoose.model('User', userSchema);