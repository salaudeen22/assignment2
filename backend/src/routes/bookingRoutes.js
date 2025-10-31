import express from 'express';
import { createBooking, getAllBookings, getBookingByRefId } from '../controllers/bookingController.js';

const router = express.Router();

router.post('/', createBooking);
router.get('/', getAllBookings);
router.get('/:refId', getBookingByRefId);

export default router;
