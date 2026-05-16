import express from 'express';
import { protect } from '../middleware/authMiddleware.js';
import { upload } from '../middleware/uploadMiddleware.js';
import { getExpenses, addExpense, updateExpense, deleteExpense } from '../controllers/expenseController.js';
const router = express.Router();
router.route('/').get(protect, getExpenses).post(protect, upload.single('receipt'), addExpense);
router.route('/:id').put(protect, updateExpense).delete(protect, deleteExpense);
export default router;