const Plant = require('../models/Plant');
const ErrorHandler = require('../utils/errorHandler');
const asyncHandler = require('../utils/asyncHandler');
const fs = require('fs');
const path = require('path');

// Get all plants
exports.getAllPlants = asyncHandler(async (req, res, next) => {
  const { category, search, page = 1, limit = 12 } = req.query;

  let filter = {};

  if (category) {
    filter.category = category;
  }

  if (search) {
    filter.$or = [
      { plantName: { $regex: search, $options: 'i' } },
      { description: { $regex: search, $options: 'i' } }
    ];
  }

  const skip = (page - 1) * limit;

  const plants = await Plant.find(filter)
    .populate('createdBy', 'firstName lastName email')
    .skip(skip)
    .limit(parseInt(limit))
    .sort({ createdAt: -1 });

  const total = await Plant.countDocuments(filter);

  res.status(200).json({
    success: true,
    plants,
    pagination: {
      currentPage: parseInt(page),
      totalPages: Math.ceil(total / limit),
      total
    }
  });
});

// Get plant by ID
exports.getPlantById = asyncHandler(async (req, res, next) => {
  const plant = await Plant.findById(req.params.id)
    .populate('createdBy', 'firstName lastName email')
    .populate({
      path: 'reviews',
      model: 'Review'
    });

  if (!plant) {
    return next(new ErrorHandler('Plant not found', 404));
  }

  res.status(200).json({
    success: true,
    plant
  });
});

// Create plant (Admin only)
exports.createPlant = asyncHandler(async (req, res, next) => {
  const { plantName, category, price, stock, description, careInstructions } = req.body;

  if (!req.file) {
    return next(new ErrorHandler('Please upload plant image', 400));
  }

  const plant = await Plant.create({
    plantName,
    category,
    price,
    stock,
    description,
    careInstructions: typeof careInstructions === 'string' ? JSON.parse(careInstructions) : careInstructions,
    image: `/uploads/${req.file.filename}`,
    createdBy: req.user.id
  });

  res.status(201).json({
    success: true,
    message: 'Plant created successfully',
    plant
  });
});

// Update plant (Admin only)
exports.updatePlant = asyncHandler(async (req, res, next) => {
  let plant = await Plant.findById(req.params.id);

  if (!plant) {
    return next(new ErrorHandler('Plant not found', 404));
  }

  // Check authorization
  if (plant.createdBy.toString() !== req.user.id && req.user.role !== 'super_admin') {
    return next(new ErrorHandler('Not authorized to update this plant', 403));
  }

  const { plantName, category, price, stock, description, careInstructions } = req.body;

  if (plantName) plant.plantName = plantName;
  if (category) plant.category = category;
  if (price) plant.price = price;
  if (stock !== undefined) plant.stock = stock;
  if (description) plant.description = description;
  if (careInstructions) {
    plant.careInstructions = typeof careInstructions === 'string' ? JSON.parse(careInstructions) : careInstructions;
  }

  if (req.file) {
    // Delete old image
    const oldImagePath = path.join(__dirname, '../uploads/', plant.image.split('/').pop());
    if (fs.existsSync(oldImagePath)) {
      fs.unlinkSync(oldImagePath);
    }
    plant.image = `/uploads/${req.file.filename}`;
  }

  plant.updatedAt = Date.now();
  await plant.save();

  res.status(200).json({
    success: true,
    message: 'Plant updated successfully',
    plant
  });
});

// Delete plant (Admin only)
exports.deletePlant = asyncHandler(async (req, res, next) => {
  const plant = await Plant.findById(req.params.id);

  if (!plant) {
    return next(new ErrorHandler('Plant not found', 404));
  }

  // Check authorization
  if (plant.createdBy.toString() !== req.user.id && req.user.role !== 'super_admin') {
    return next(new ErrorHandler('Not authorized to delete this plant', 403));
  }

  // Delete image
  const imagePath = path.join(__dirname, '../uploads/', plant.image.split('/').pop());
  if (fs.existsSync(imagePath)) {
    fs.unlinkSync(imagePath);
  }

  await Plant.findByIdAndDelete(req.params.id);

  res.status(200).json({
    success: true,
    message: 'Plant deleted successfully'
  });
});

// Get plants by category
exports.getPlantsByCategory = asyncHandler(async (req, res, next) => {
  const { category } = req.params;

  const plants = await Plant.find({ category })
    .populate('createdBy', 'firstName lastName email')
    .sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    plants
  });
});
