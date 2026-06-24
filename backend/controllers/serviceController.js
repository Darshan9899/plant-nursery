const Service = require('../models/Service');
const ErrorHandler = require('../utils/errorHandler');
const asyncHandler = require('../utils/asyncHandler');
const fs = require('fs');
const path = require('path');

// Get all services
exports.getAllServices = asyncHandler(async (req, res, next) => {
  const services = await Service.find({ isActive: true })
    .populate('createdBy', 'firstName lastName email')
    .sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    services
  });
});

// Get service by ID
exports.getServiceById = asyncHandler(async (req, res, next) => {
  const service = await Service.findById(req.params.id)
    .populate('createdBy', 'firstName lastName email');

  if (!service) {
    return next(new ErrorHandler('Service not found', 404));
  }

  res.status(200).json({
    success: true,
    service
  });
});

// Create service (Admin only)
exports.createService = asyncHandler(async (req, res, next) => {
  const { serviceName, description, price, duration } = req.body;

  if (!req.file) {
    return next(new ErrorHandler('Please upload service image', 400));
  }

  const service = await Service.create({
    serviceName,
    description,
    price,
    duration,
    image: `/uploads/${req.file.filename}`,
    createdBy: req.user.id
  });

  res.status(201).json({
    success: true,
    message: 'Service created successfully',
    service
  });
});

// Update service (Admin only)
exports.updateService = asyncHandler(async (req, res, next) => {
  let service = await Service.findById(req.params.id);

  if (!service) {
    return next(new ErrorHandler('Service not found', 404));
  }

  // Check authorization
  if (service.createdBy.toString() !== req.user.id && req.user.role !== 'super_admin') {
    return next(new ErrorHandler('Not authorized to update this service', 403));
  }

  const { serviceName, description, price, duration, isActive } = req.body;

  if (serviceName) service.serviceName = serviceName;
  if (description) service.description = description;
  if (price) service.price = price;
  if (duration) service.duration = duration;
  if (isActive !== undefined) service.isActive = isActive;

  if (req.file) {
    const oldImagePath = path.join(__dirname, '../uploads/', service.image.split('/').pop());
    if (fs.existsSync(oldImagePath)) {
      fs.unlinkSync(oldImagePath);
    }
    service.image = `/uploads/${req.file.filename}`;
  }

  service.updatedAt = Date.now();
  await service.save();

  res.status(200).json({
    success: true,
    message: 'Service updated successfully',
    service
  });
});

// Delete service (Admin only)
exports.deleteService = asyncHandler(async (req, res, next) => {
  const service = await Service.findById(req.params.id);

  if (!service) {
    return next(new ErrorHandler('Service not found', 404));
  }

  // Check authorization
  if (service.createdBy.toString() !== req.user.id && req.user.role !== 'super_admin') {
    return next(new ErrorHandler('Not authorized to delete this service', 403));
  }

  const imagePath = path.join(__dirname, '../uploads/', service.image.split('/').pop());
  if (fs.existsSync(imagePath)) {
    fs.unlinkSync(imagePath);
  }

  await Service.findByIdAndDelete(req.params.id);

  res.status(200).json({
    success: true,
    message: 'Service deleted successfully'
  });
});
