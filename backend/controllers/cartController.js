const Cart = require('../models/Cart');
const Plant = require('../models/Plant');
const ErrorHandler = require('../utils/errorHandler');
const asyncHandler = require('../utils/asyncHandler');

// Get cart
exports.getCart = asyncHandler(async (req, res, next) => {
  let cart = await Cart.findOne({ user: req.user.id }).populate('items.plant');

  if (!cart) {
    cart = await Cart.create({ user: req.user.id, items: [] });
  }

  // Calculate total
  const totalPrice = cart.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  cart.totalPrice = totalPrice;
  await cart.save();

  res.status(200).json({
    success: true,
    cart
  });
});

// Add to cart
exports.addToCart = asyncHandler(async (req, res, next) => {
  const { plantId, quantity = 1 } = req.body;

  const plant = await Plant.findById(plantId);
  if (!plant) {
    return next(new ErrorHandler('Plant not found', 404));
  }

  if (plant.stock < quantity) {
    return next(new ErrorHandler('Insufficient stock', 400));
  }

  let cart = await Cart.findOne({ user: req.user.id });

  if (!cart) {
    cart = await Cart.create({
      user: req.user.id,
      items: [{
        plant: plantId,
        quantity,
        price: plant.price
      }]
    });
  } else {
    const itemIndex = cart.items.findIndex(item => item.plant.toString() === plantId);

    if (itemIndex > -1) {
      cart.items[itemIndex].quantity += quantity;
    } else {
      cart.items.push({
        plant: plantId,
        quantity,
        price: plant.price
      });
    }
  }

  // Calculate total
  const totalPrice = cart.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  cart.totalPrice = totalPrice;

  await cart.save();

  res.status(200).json({
    success: true,
    message: 'Item added to cart',
    cart
  });
});

// Remove from cart
exports.removeFromCart = asyncHandler(async (req, res, next) => {
  const { plantId } = req.body;

  let cart = await Cart.findOne({ user: req.user.id });

  if (!cart) {
    return next(new ErrorHandler('Cart not found', 404));
  }

  cart.items = cart.items.filter(item => item.plant.toString() !== plantId);

  // Calculate total
  const totalPrice = cart.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  cart.totalPrice = totalPrice;

  await cart.save();

  res.status(200).json({
    success: true,
    message: 'Item removed from cart',
    cart
  });
});

// Update cart item quantity
exports.updateCartQuantity = asyncHandler(async (req, res, next) => {
  const { plantId, quantity } = req.body;

  const plant = await Plant.findById(plantId);
  if (!plant) {
    return next(new ErrorHandler('Plant not found', 404));
  }

  if (plant.stock < quantity) {
    return next(new ErrorHandler('Insufficient stock', 400));
  }

  let cart = await Cart.findOne({ user: req.user.id });

  if (!cart) {
    return next(new ErrorHandler('Cart not found', 404));
  }

  const itemIndex = cart.items.findIndex(item => item.plant.toString() === plantId);

  if (itemIndex > -1) {
    if (quantity <= 0) {
      cart.items.splice(itemIndex, 1);
    } else {
      cart.items[itemIndex].quantity = quantity;
    }
  }

  // Calculate total
  const totalPrice = cart.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  cart.totalPrice = totalPrice;

  await cart.save();

  res.status(200).json({
    success: true,
    message: 'Cart updated',
    cart
  });
});

// Clear cart
exports.clearCart = asyncHandler(async (req, res, next) => {
  await Cart.updateOne(
    { user: req.user.id },
    { items: [], totalPrice: 0 }
  );

  res.status(200).json({
    success: true,
    message: 'Cart cleared'
  });
});
