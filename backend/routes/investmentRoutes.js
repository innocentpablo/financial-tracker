import express from 'express';
import { protect } from '../middleware/authMiddleware.js';
import { getInvestments, addInvestment, updateInvestment, deleteInvestment } from '../controllers/investmentController.js';
const router = express.Router();
router.route('/').get(protect, getInvestments).post(protect, addInvestment);
router.route('/:id').put(protect, updateInvestment).delete(protect, deleteInvestment);
export default router;