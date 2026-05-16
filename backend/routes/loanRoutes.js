import express from 'express';
import { protect } from '../middleware/authMiddleware.js';
import { getLoans, addLoan, updateLoan, deleteLoan } from '../controllers/loanController.js';
const router = express.Router();
router.route('/').get(protect, getLoans).post(protect, addLoan);
router.route('/:id').put(protect, updateLoan).delete(protect, deleteLoan);
export default router;