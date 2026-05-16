import express from 'express';
import { protect } from '../middleware/authMiddleware.js';
import { getBudgets, addBudget, updateBudget, deleteBudget } from '../controllers/budgetController.js';
const router = express.Router();
router.route('/').get(protect, getBudgets).post(protect, addBudget);
router.route('/:id').put(protect, updateBudget).delete(protect, deleteBudget);
export default router;