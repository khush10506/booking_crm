import express from 'express';
import { protect } from '../middleware/auth.js';
import { myNotifications, markRead, markAllRead } from '../controllers/notificationController.js';

const router = express.Router();
router.get('/', protect, myNotifications);
router.patch('/:id/read', protect, markRead);
router.patch('/read-all', protect, markAllRead);

export default router;
