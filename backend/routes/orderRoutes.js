const express = require('express');
const router = express.Router();
const {
  createOrder,
  getUserOrders,
  getAllOrders,
  getOrderById,
  updateOrderStatus,
  cancelOrder
} = require('../controllers/orderController');
const { protect, authorize } = require('../middleware/auth');

// Customer routes
router.post('/', protect, createOrder);
router.get('/user/orders', protect, getUserOrders);
router.get('/user/:id', protect, getOrderById);
router.put('/cancel/:id', protect, cancelOrder);

// Admin routes
router.get('/', protect, authorize('user_admin', 'super_admin'), getAllOrders);
router.put('/status/:id', protect, authorize('user_admin', 'super_admin'), updateOrderStatus);

module.exports = router;
