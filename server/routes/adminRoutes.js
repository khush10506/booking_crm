import express from 'express';
import { protect, authorize } from '../middleware/auth.js';
import { stats, listUsers } from '../controllers/adminController.js';

const router = express.Router();
router.get('/stats', protect, authorize('admin'), stats);
router.get('/users', protect, authorize('admin'), listUsers);

export default router;
