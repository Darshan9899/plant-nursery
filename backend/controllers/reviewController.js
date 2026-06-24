const Review = require('../models/Review');
const Plant = require('../models/Plant');
const Order = require('../models/Order');
const ErrorHandler = require('../utils/errorHandler');
const asyncHandler = require('../utils/asyncHandler');

// Create review
exports.createReview = asyncHandler(async (req, res, next) => {
  const { plantId, rating, title, comment } = req.body;

  const plant = await Plant.findById(plantId);
  if (!plant) {
    return next(new ErrorHandler('Plant not found', 404));
  }

  // Check if user has purchased this plant
  const order = await Order.findOne({
    customer: req.user.id,
    'items.plant': plantId,
    orderStatus: 'Delivered'
  });

  if (!order) {
    return next(new ErrorHandler('You can only review plants you have purchased', 400));
  }

  // Check if already reviewed
  const existingReview = await Review.findOne({
    plant: plantId,
    user: req.user.id
  });

  if (existingReview) {
    return next(new ErrorHandler('You have already reviewed this plant', 400));
  }

  const review = await Review.create({
    rating,
    title,
    comment,
    plant: plantId,
    user: req.user.id
  });

  // Update plant rating
  const reviews = await Review.find({ plant: plantId });
  const avgRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
  
  plant.ratings = parseFloat(avgRating.toFixed(1));
  plant.numberOfReviews = reviews.length;
  await plant.save();

  res.status(201).json({
    success: true,
    message: 'Review created successfully',
    review
  });
});

// Get plant reviews
exports.getPlantReviews = asyncHandler(async (req, res, next) => {
  const { page = 1, limit = 10 } = req.query;
  const skip = (page - 1) * limit;

  const reviews = await Review.find({ plant: req.params.plantId })
    .populate('user', 'firstName lastName profileImage')
    .skip(skip)
    .limit(parseInt(limit))
    .sort({ createdAt: -1 });

  const total = await Review.countDocuments({ plant: req.params.plantId });

  res.status(200).json({
    success: true,
    reviews,
    pagination: {
      currentPage: parseInt(page),
      totalPages: Math.ceil(total / limit),
      total
    }
  });
});

// Get user reviews
exports.getUserReviews = asyncHandler(async (req, res, next) => {
  const reviews = await Review.find({ user: req.user.id })
    .populate('plant', 'plantName image')
    .sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    reviews
  });
});

// Delete review
exports.deleteReview = asyncHandler(async (req, res, next) => {
  const review = await Review.findById(req.params.id);

  if (!review) {
    return next(new ErrorHandler('Review not found', 404));
  }

  // Check authorization
  if (review.user.toString() !== req.user.id && req.user.role !== 'super_admin') {
    return next(new ErrorHandler('Not authorized to delete this review', 403));
  }

  const plantId = review.plant;

  await Review.findByIdAndDelete(req.params.id);

  // Update plant rating
  const reviews = await Review.find({ plant: plantId });
  const plant = await Plant.findById(plantId);

  if (reviews.length > 0) {
    const avgRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
    plant.ratings = parseFloat(avgRating.toFixed(1));
  } else {
    plant.ratings = 0;
  }
  plant.numberOfReviews = reviews.length;
  await plant.save();

  res.status(200).json({
    success: true,
    message: 'Review deleted successfully'
  });
});
