import express from 'express';
import { protect } from '../middleware/authMiddleware.js';
import { getNotifications, addNotification, markAsRead, updateNotification, deleteNotification } from '../controllers/notificationController.js';
const router = express.Router();
router.route('/').get(protect, getNotifications).post(protect, addNotification);
router.put('/:id/read', protect, markAsRead);
router.route('/:id').put(protect, updateNotification).delete(protect, deleteNotification);
export default router;