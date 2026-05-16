import Notification from '../models/Notification.js';
import { getAll, createOne, updateOne, deleteOne } from './baseController.js';
export const getNotifications = getAll(Notification);
export const addNotification = createOne(Notification);
export const markAsRead = async (req, res) => {
  const notification = await Notification.findOneAndUpdate(
    { _id: req.params.id, userId: req.user.id },
    { isRead: true },
    { new: true }
  );
  if (!notification) return res.status(404).json({ message: 'Not found' });
  res.json(notification);
};
export const updateNotification = updateOne(Notification);
export const deleteNotification = deleteOne(Notification);