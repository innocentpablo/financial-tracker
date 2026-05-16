import express from 'express';
import { protect } from '../middleware/authMiddleware.js';
import { getWishlist, addWishlistItem, updateWishlistItem, deleteWishlistItem } from '../controllers/wishlistController.js';
const router = express.Router();
router.route('/').get(protect, getWishlist).post(protect, addWishlistItem);
router.route('/:id').put(protect, updateWishlistItem).delete(protect, deleteWishlistItem);
export default router;