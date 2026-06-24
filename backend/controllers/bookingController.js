const Booking = require('../models/Booking');
const Service = require('../models/Service');
const ErrorHandler = require('../utils/errorHandler');
const asyncHandler = require('../utils/asyncHandler');

// Create booking
exports.createBooking = asyncHandler(async (req, res, next) => {
  const { serviceId, bookingDate, notes } = req.body;

  if (!serviceId || !bookingDate) {
    return next(new ErrorHandler('Please provide service ID and booking date', 400));
  }

  const service = await Service.findById(serviceId);
  if (!service) {
    return next(new ErrorHandler('Service not found', 404));
  }

  if (!service.isActive) {
    return next(new ErrorHandler('Service is not available', 400));
  }

  const booking = await Booking.create({
    customer: req.user.id,
    service: serviceId,
    bookingDate: new Date(bookingDate),
    notes
  });

  await booking.populate('service', 'serviceName description price duration');

  res.status(201).json({
    success: true,
    message: 'Service booked successfully',
    booking
  });
});

// Get user bookings
exports.getUserBookings = asyncHandler(async (req, res, next) => {
  const bookings = await Booking.find({ customer: req.user.id })
    .populate('service', 'serviceName description price duration image')
    .sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    bookings
  });
});

// Get booking by ID
exports.getBookingById = asyncHandler(async (req, res, next) => {
  const booking = await Booking.findById(req.params.id)
    .populate('service', 'serviceName description price duration image')
    .populate('customer', 'firstName lastName email phone');

  if (!booking) {
    return next(new ErrorHandler('Booking not found', 404));
  }

  // Check if user owns this booking or is admin
  if (booking.customer._id.toString() !== req.user.id && req.user.role !== 'user_admin' && req.user.role !== 'super_admin') {
    return next(new ErrorHandler('Not authorized to view this booking', 403));
  }

  res.status(200).json({
    success: true,
    booking
  });
});

// Get all bookings (Admin only)
exports.getAllBookings = asyncHandler(async (req, res, next) => {
  const { status, page = 1, limit = 10 } = req.query;

  const query = {};
  if (status) {
    query.status = status;
  }

  const bookings = await Booking.find(query)
    .populate('service', 'serviceName description price duration')
    .populate('customer', 'firstName lastName email phone')
    .sort({ createdAt: -1 })
    .limit(limit * 1)
    .skip((page - 1) * limit);

  const total = await Booking.countDocuments(query);

  res.status(200).json({
    success: true,
    bookings,
    pagination: {
      currentPage: parseInt(page),
      totalPages: Math.ceil(total / limit),
      totalBookings: total,
      hasNext: page * limit < total,
      hasPrev: page > 1
    }
  });
});

// Update booking status (Admin only)
exports.updateBookingStatus = asyncHandler(async (req, res, next) => {
  const { status } = req.body;

  if (!['pending', 'confirmed', 'completed', 'cancelled'].includes(status)) {
    return next(new ErrorHandler('Invalid status', 400));
  }

  const booking = await Booking.findById(req.params.id);

  if (!booking) {
    return next(new ErrorHandler('Booking not found', 404));
  }

  booking.status = status;
  booking.updatedAt = Date.now();
  await booking.save();

  await booking.populate('service', 'serviceName description price duration');
  await booking.populate('customer', 'firstName lastName email phone');

  res.status(200).json({
    success: true,
    message: 'Booking status updated successfully',
    booking
  });
});

// Cancel booking
exports.cancelBooking = asyncHandler(async (req, res, next) => {
  const booking = await Booking.findById(req.params.id);

  if (!booking) {
    return next(new ErrorHandler('Booking not found', 404));
  }

  // Check if user owns this booking
  if (booking.customer.toString() !== req.user.id) {
    return next(new ErrorHandler('Not authorized to cancel this booking', 403));
  }

  if (booking.status === 'completed') {
    return next(new ErrorHandler('Cannot cancel a completed booking', 400));
  }

  booking.status = 'cancelled';
  booking.updatedAt = Date.now();
  await booking.save();

  res.status(200).json({
    success: true,
    message: 'Booking cancelled successfully'
  });
});