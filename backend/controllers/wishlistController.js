const Wishlist = require('../models/Wishlist');
const Plant = require('../models/Plant');
const ErrorHandler = require('../utils/errorHandler');
const asyncHandler = require('../utils/asyncHandler');

// Get wishlist
exports.getWishlist = asyncHandler(async (req, res, next) => {
  let wishlist = await Wishlist.findOne({ user: req.user.id })
    .populate('plants');

  if (!wishlist) {
    wishlist = await Wishlist.create({ user: req.user.id, plants: [] });
  }

  res.status(200).json({
    success: true,
    wishlist
  });
});

// Add to wishlist
exports.addToWishlist = asyncHandler(async (req, res, next) => {
  const { plantId } = req.body;

  const plant = await Plant.findById(plantId);
  if (!plant) {
    return next(new ErrorHandler('Plant not found', 404));
  }

  let wishlist = await Wishlist.findOne({ user: req.user.id });

  if (!wishlist) {
    wishlist = await Wishlist.create({
      user: req.user.id,
      plants: [plantId]
    });
  } else {
    if (!wishlist.plants.includes(plantId)) {
      wishlist.plants.push(plantId);
    }
  }

  wishlist.updatedAt = Date.now();
  await wishlist.save();

  res.status(200).json({
    success: true,
    message: 'Added to wishlist',
    wishlist
  });
});

// Remove from wishlist
exports.removeFromWishlist = asyncHandler(async (req, res, next) => {
  const { plantId } = req.body;

  let wishlist = await Wishlist.findOne({ user: req.user.id });

  if (!wishlist) {
    return next(new ErrorHandler('Wishlist not found', 404));
  }

  wishlist.plants = wishlist.plants.filter(
    plant => plant.toString() !== plantId
  );

  wishlist.updatedAt = Date.now();
  await wishlist.save();

  res.status(200).json({
    success: true,
    message: 'Removed from wishlist',
    wishlist
  });
});
