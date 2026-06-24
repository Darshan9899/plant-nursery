const express = require('express');
const router = express.Router();
const {
  createBooking,
  getUserBookings,
  getBookingById,
  getAllBookings,
  updateBookingStatus,
  cancelBooking
} = require('../controllers/bookingController');
const { protect, authorize } = require('../middleware/auth');

// Customer routes
router.post('/', protect, createBooking);
router.get('/user', protect, getUserBookings);
router.get('/user/:id', protect, getBookingById);
router.put('/cancel/:id', protect, cancelBooking);

// Admin routes
router.get('/', protect, authorize('user_admin', 'super_admin'), getAllBookings);
router.put('/status/:id', protect, authorize('user_admin', 'super_admin'), updateBookingStatus);

module.exports = router;