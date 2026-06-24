const Order = require('../models/Order');
const Cart = require('../models/Cart');
const Plant = require('../models/Plant');
const ErrorHandler = require('../utils/errorHandler');
const asyncHandler = require('../utils/asyncHandler');

// Create order
exports.createOrder = asyncHandler(async (req, res, next) => {
  const { items, shippingAddress, notes } = req.body;

  if (!items || items.length === 0) {
    return next(new ErrorHandler('Order must have at least one item', 400));
  }

  let totalPrice = 0;
  const orderItems = [];

  for (const item of items) {
    const plant = await Plant.findById(item.plantId);
    
    if (!plant) {
      return next(new ErrorHandler(`Plant with ID ${item.plantId} not found`, 404));
    }

    if (plant.stock < item.quantity) {
      return next(new ErrorHandler(`Insufficient stock for ${plant.plantName}`, 400));
    }

    const subtotal = plant.price * item.quantity;
    totalPrice += subtotal;

    orderItems.push({
      plant: item.plantId,
      quantity: item.quantity,
      price: plant.price,
      subtotal
    });

    // Reduce plant stock
    plant.stock -= item.quantity;
    await plant.save();
  }

  const order = await Order.create({
    customer: req.user.id,
    items: orderItems,
    totalPrice,
    shippingAddress,
    notes
  });

  // Clear cart
  await Cart.updateOne(
    { user: req.user.id },
    { items: [] }
  );

  res.status(201).json({
    success: true,
    message: 'Order created successfully',
    order
  });
});

// Get user orders
exports.getUserOrders = asyncHandler(async (req, res, next) => {
  const { page = 1, limit = 10 } = req.query;
  const skip = (page - 1) * limit;

  const orders = await Order.find({ customer: req.user.id })
    .populate('items.plant')
    .skip(skip)
    .limit(parseInt(limit))
    .sort({ createdAt: -1 });

  const total = await Order.countDocuments({ customer: req.user.id });

  res.status(200).json({
    success: true,
    orders,
    pagination: {
      currentPage: parseInt(page),
      totalPages: Math.ceil(total / limit),
      total
    }
  });
});

// Get all orders (Super Admin)
exports.getAllOrders = asyncHandler(async (req, res, next) => {
  const { page = 1, limit = 10, orderStatus } = req.query;
  const skip = (page - 1) * limit;

  let filter = {};
  if (orderStatus) {
    filter.orderStatus = orderStatus;
  }

  const orders = await Order.find(filter)
    .populate('customer', 'firstName lastName email phone')
    .populate('items.plant')
    .skip(skip)
    .limit(parseInt(limit))
    .sort({ createdAt: -1 });

  const total = await Order.countDocuments(filter);

  res.status(200).json({
    success: true,
    orders,
    pagination: {
      currentPage: parseInt(page),
      totalPages: Math.ceil(total / limit),
      total
    }
  });
});

// Get order by ID
exports.getOrderById = asyncHandler(async (req, res, next) => {
  const order = await Order.findById(req.params.id)
    .populate('customer')
    .populate('items.plant');

  if (!order) {
    return next(new ErrorHandler('Order not found', 404));
  }

  // Check if user is authorized
  if (order.customer._id.toString() !== req.user.id && req.user.role === 'customer') {
    return next(new ErrorHandler('Not authorized to view this order', 403));
  }

  res.status(200).json({
    success: true,
    order
  });
});

// Update order status (Admin only)
exports.updateOrderStatus = asyncHandler(async (req, res, next) => {
  const { orderStatus, paymentStatus } = req.body;

  let order = await Order.findById(req.params.id);

  if (!order) {
    return next(new ErrorHandler('Order not found', 404));
  }

  if (orderStatus) order.orderStatus = orderStatus;
  if (paymentStatus) order.paymentStatus = paymentStatus;

  order.updatedAt = Date.now();
  await order.save();

  res.status(200).json({
    success: true,
    message: 'Order status updated successfully',
    order
  });
});

// Cancel order
exports.cancelOrder = asyncHandler(async (req, res, next) => {
  const order = await Order.findById(req.params.id);

  if (!order) {
    return next(new ErrorHandler('Order not found', 404));
  }

  // Check authorization
  if (order.customer.toString() !== req.user.id && req.user.role === 'customer') {
    return next(new ErrorHandler('Not authorized to cancel this order', 403));
  }

  // Only pending orders can be cancelled
  if (order.orderStatus !== 'Pending') {
    return next(new ErrorHandler('Only pending orders can be cancelled', 400));
  }

  // Restore plant stock
  for (const item of order.items) {
    const plant = await Plant.findById(item.plant);
    if (plant) {
      plant.stock += item.quantity;
      await plant.save();
    }
  }

  order.orderStatus = 'Cancelled';
  order.updatedAt = Date.now();
  await order.save();

  res.status(200).json({
    success: true,
    message: 'Order cancelled successfully',
    order
  });
});
