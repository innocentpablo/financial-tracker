import express from 'express';
import { protect } from '../middleware/authMiddleware.js';
import { getSavingsGoals, addSavingsGoal, updateSavingsGoal, deleteSavingsGoal } from '../controllers/savingsController.js';
const router = express.Router();
router.route('/').get(protect, getSavingsGoals).post(protect, addSavingsGoal);
router.route('/:id').put(protect, updateSavingsGoal).delete(protect, deleteSavingsGoal);
export default router;