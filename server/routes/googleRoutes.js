import express from 'express';
import { protect } from '../middleware/auth.js';
import { connect, callback, status } from '../controllers/googleController.js';

const router = express.Router();
router.get('/connect', protect, connect);
router.get('/callback', callback);
router.get('/status', protect, status);

export default router;
