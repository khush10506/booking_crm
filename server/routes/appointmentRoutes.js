import express from 'express';
import { protect, authorize } from '../middleware/auth.js';
import {
  createAppointment,
  myAppointments,
  allAppointments,
  updateStatus,
  bookedSlots,
} from '../controllers/appointmentController.js';

const router = express.Router();

router.get('/slots', protect, bookedSlots);
router.post('/', protect, createAppointment);
router.get('/me', protect, myAppointments);
router.get('/', protect, authorize('admin', 'support'), allAppointments);
router.patch('/:id/status', protect, authorize('admin', 'support'), updateStatus);

export default router;
