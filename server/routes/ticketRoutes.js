import express from 'express';
import multer from 'multer';
import path from 'path';
import { protect, authorize } from '../middleware/auth.js';
import { createTicket, myTickets, allTickets, updateTicket, addResponse } from '../controllers/ticketController.js';

const storage = multer.diskStorage({
  destination: 'uploads/',
  filename: (req, file, cb) => cb(null, `${Date.now()}-${file.originalname}`),
});
const upload = multer({ storage });

const router = express.Router();
router.post('/', protect, upload.single('screenshot'), createTicket);
router.get('/me', protect, myTickets);
router.get('/', protect, authorize('admin', 'support'), allTickets);
router.patch('/:id', protect, authorize('admin', 'support'), updateTicket);
router.post('/:id/response', protect, addResponse);

export default router;
