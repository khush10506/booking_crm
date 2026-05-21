import express from 'express';
import { protect } from '../middleware/auth.js';
import { chatWithAI, clearChat } from '../controllers/chatController.js';

const router = express.Router();

router.post('/', protect, chatWithAI);
router.delete('/session', protect, clearChat);

export default router;
