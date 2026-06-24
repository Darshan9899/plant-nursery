const User = require('../models/User');
const Order = require('../models/Order');
const Plant = require('../models/Plant');
const Service = require('../models/Service');
const Booking = require('../models/Booking');
const ErrorHandler = require('../utils/errorHandler');
const asyncHandler = require('../utils/asyncHandler');

// Get all users (Super Admin)
exports.getAllUsers = asyncHandler(async (req, res, next) => {
  const { page = 1, limit = 10, role } = req.query;
  const skip = (page - 1) * limit;

  let filter = {};
  if (role) {
    filter.role = role;
  }

  const users = await User.find(filter)
    .select('-password')
    .skip(skip)
    .limit(parseInt(limit))
    .sort({ createdAt: -1 });

  const total = await User.countDocuments(filter);

  res.status(200).json({
    success: true,
    users,
    pagination: {
      currentPage: parseInt(page),
      totalPages: Math.ceil(total / limit),
      total
    }
  });
});

// Get user by ID
exports.getUserById = asyncHandler(async (req, res, next) => {
  const user = await User.findById(req.params.id).select('-password');

  if (!user) {
    return next(new ErrorHandler('User not found', 404));
  }

  res.status(200).json({
    success: true,
    user
  });
});

// Update user role (Super Admin only)
exports.updateUserRole = asyncHandler(async (req, res, next) => {
  const { role } = req.body;

  if (!['customer', 'user_admin', 'super_admin'].includes(role)) {
    return next(new ErrorHandler('Invalid role', 400));
  }

  let user = await User.findById(req.params.id);

  if (!user) {
    return next(new ErrorHandler('User not found', 404));
  }

  user.role = role;
  user.updatedAt = Date.now();
  await user.save();

  res.status(200).json({
    success: true,
    message: 'User role updated successfully',
    user
  });
});

// Deactivate user
exports.deactivateUser = asyncHandler(async (req, res, next) => {
  let user = await User.findById(req.params.id);

  if (!user) {
    return next(new ErrorHandler('User not found', 404));
  }

  user.isActive = false;
  user.updatedAt = Date.now();
  await user.save();

  res.status(200).json({
    success: true,
    message: 'User deactivated successfully'
  });
});

// Activate user
exports.activateUser = asyncHandler(async (req, res, next) => {
  let user = await User.findById(req.params.id);

  if (!user) {
    return next(new ErrorHandler('User not found', 404));
  }

  user.isActive = true;
  user.updatedAt = Date.now();
  await user.save();

  res.status(200).json({
    success: true,
    message: 'User activated successfully'
  });
});

// Dashboard stats (Super Admin)
exports.getDashboardStats = asyncHandler(async (req, res, next) => {
  const totalUsers = await User.countDocuments();
  const totalAdmins = await User.countDocuments({ 
    role: { $in: ['user_admin', 'super_admin'] } 
  });
  const totalCustomers = await User.countDocuments({ role: 'customer' });
  const totalPlants = await Plant.countDocuments();
  const totalOrders = await Order.countDocuments();
  const totalServices = await Service.countDocuments();
  const totalBookings = await Booking.countDocuments();

  // Calculate revenue
  const orderStats = await Order.aggregate([
    {
      $group: {
        _id: null,
        totalRevenue: { $sum: '$totalPrice' },
        completedOrders: {
          $sum: {
            $cond: [{ $eq: ['$orderStatus', 'Delivered'] }, 1, 0]
          }
        },
        pendingOrders: {
          $sum: {
            $cond: [{ $eq: ['$orderStatus', 'Pending'] }, 1, 0]
          }
        }
      }
    }
  ]);

  // Calculate booking stats
  const bookingStats = await Booking.aggregate([
    {
      $group: {
        _id: null,
        completedBookings: {
          $sum: {
            $cond: [{ $eq: ['$status', 'completed'] }, 1, 0]
          }
        },
        pendingBookings: {
          $sum: {
            $cond: [{ $eq: ['$status', 'pending'] }, 1, 0]
          }
        },
        confirmedBookings: {
          $sum: {
            $cond: [{ $eq: ['$status', 'confirmed'] }, 1, 0]
          }
        }
      }
    }
  ]);

  const revenue = orderStats[0]?.totalRevenue || 0;
  const completedOrders = orderStats[0]?.completedOrders || 0;
  const pendingOrders = orderStats[0]?.pendingOrders || 0;

  const completedBookings = bookingStats[0]?.completedBookings || 0;
  const pendingBookings = bookingStats[0]?.pendingBookings || 0;
  const confirmedBookings = bookingStats[0]?.confirmedBookings || 0;

  res.status(200).json({
    success: true,
    stats: {
      totalUsers,
      totalAdmins,
      totalCustomers,
      totalPlants,
      totalOrders,
      totalServices,
      totalBookings,
      revenue,
      completedOrders,
      pendingOrders,
      completedBookings,
      pendingBookings,
      confirmedBookings
    }
  });
});

// Get user statistics
exports.getUserStatistics = asyncHandler(async (req, res, next) => {
  const stats = await User.aggregate([
    {
      $group: {
        _id: '$role',
        count: { $sum: 1 }
      }
    }
  ]);

  res.status(200).json({
    success: true,
    statistics: stats
  });
});
