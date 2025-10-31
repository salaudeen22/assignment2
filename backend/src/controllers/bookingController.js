import Booking from '../models/Booking.js';
import Experience from '../models/Experience.js';
import mongoose from 'mongoose';

// Create a new booking
export const createBooking = async (req, res) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const {
      experienceId,
      experienceName,
      userName,
      email,
      phone,
      date,
      time,
      quantity,
      price,
      promoCode,
      discount,
      totalAmount
    } = req.body;

    // Validate required fields
    if (!experienceId || !userName || !email || !phone || !date || !time || !quantity || !totalAmount) {
      await session.abortTransaction();
      return res.status(400).json({ message: 'All required fields must be provided' });
    }

    // Find experience and check availability
    const experience = await Experience.findById(experienceId).session(session);

    if (!experience) {
      await session.abortTransaction();
      return res.status(404).json({ message: 'Experience not found' });
    }

    // Find the date slot
    const dateSlot = experience.dateSlots.find(ds => ds.date === date);

    if (!dateSlot) {
      await session.abortTransaction();
      return res.status(404).json({ message: 'Selected date is not available' });
    }

    // Find the time slot
    const timeSlot = dateSlot.slots.find(slot => slot.time === time);

    if (!timeSlot) {
      await session.abortTransaction();
      return res.status(404).json({ message: 'Selected time slot is not available' });
    }

    // Check if enough slots are available
    if (timeSlot.available < quantity) {
      await session.abortTransaction();
      return res.status(400).json({
        message: `Not enough slots available. Only ${timeSlot.available} slots remaining`
      });
    }

    // Generate unique reference ID
    const refId = 'BK' + Date.now().toString(36).toUpperCase() + Math.random().toString(36).substr(2, 5).toUpperCase();

    // Create booking
    const booking = new Booking({
      experienceId,
      experienceName,
      userName,
      email,
      phone,
      date,
      time,
      quantity,
      price,
      promoCode: promoCode || null,
      discount: discount || 0,
      totalAmount,
      refId,
      status: 'confirmed'
    });

    await booking.save({ session });

    // Update slot availability
    timeSlot.available -= quantity;
    await experience.save({ session });

    await session.commitTransaction();

    res.status(201).json({
      success: true,
      booking,
      message: 'Booking confirmed successfully'
    });

  } catch (error) {
    await session.abortTransaction();
    res.status(500).json({ message: 'Server error', error: error.message });
  } finally {
    session.endSession();
  }
};

// Get all bookings (optional - for admin)
export const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({}).populate('experienceId');
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get booking by refId
export const getBookingByRefId = async (req, res) => {
  try {
    const booking = await Booking.findOne({ refId: req.params.refId }).populate('experienceId');

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    res.json(booking);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
