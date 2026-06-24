const User = require('../models/User');
const ErrorHandler = require('../utils/errorHandler');
const asyncHandler = require('../utils/asyncHandler');

// Register User
exports.register = asyncHandler(async (req, res, next) => {
  const { firstName, lastName, email, phone, password, role } = req.body;

  // Validate input
  if (!firstName || !lastName || !email || !phone || !password) {
    return next(new ErrorHandler('Please provide all required fields', 400));
  }

  // Check if user already exists
  let user = await User.findOne({ email });
  if (user) {
    return next(new ErrorHandler('Email already registered', 400));
  }

  // Create user
  user = await User.create({
    firstName,
    lastName,
    email,
    phone,
    password,
    role: role || 'customer'
  });

  // Persist session user ID
  req.session.userId = user._id;

  res.status(201).json({
    success: true,
    message: 'User registered successfully',
    user: {
      id: user._id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      role: user.role
    }
  });
});

// Login User
exports.login = asyncHandler(async (req, res, next) => {
  const { email, password } = req.body;

  // Validate input
  if (!email || !password) {
    return next(new ErrorHandler('Please provide email and password', 400));
  }

  // Check user exists
  const user = await User.findOne({ email }).select('+password');
  if (!user) {
    return next(new ErrorHandler('Invalid email or password', 401));
  }

  // Check password
  const isPasswordMatch = await user.comparePassword(password);
  if (!isPasswordMatch) {
    return next(new ErrorHandler('Invalid email or password', 401));
  }

  // Persist session user ID
  req.session.userId = user._id;

  res.status(200).json({
    success: true,
    message: 'Login successful',
    user: {
      id: user._id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      role: user.role
    }
  });
});

// Get Current User
exports.getCurrentUser = asyncHandler(async (req, res, next) => {
  const user = await User.findById(req.user.id);

  res.status(200).json({
    success: true,
    user
  });
});

// Logout User
exports.logout = asyncHandler(async (req, res, next) => {
  req.session.destroy((err) => {
    if (err) {
      return next(new ErrorHandler('Error logging out', 500));
    }
    res.status(200).json({ success: true, message: 'Logged out successfully' });
  });
});

// Update User Profile
exports.updateProfile = asyncHandler(async (req, res, next) => {
  const { firstName, lastName, phone, address } = req.body;

  let user = await User.findById(req.user.id);

  if (firstName) user.firstName = firstName;
  if (lastName) user.lastName = lastName;
  if (phone) user.phone = phone;
  if (address) user.address = address;

  if (req.file) {
    user.profileImage = `/uploads/${req.file.filename}`;
  }

  user.updatedAt = Date.now();
  await user.save();

  res.status(200).json({
    success: true,
    message: 'Profile updated successfully',
    user
  });
});
