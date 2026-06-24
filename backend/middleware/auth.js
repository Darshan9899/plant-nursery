const User = require('../models/User');
const ErrorHandler = require('../utils/errorHandler');
const asyncHandler = require('../utils/asyncHandler');

// Verify session-based auth
exports.protect = asyncHandler(async (req, res, next) => {
  const userId = req.session?.userId;

  if (!userId) {
    return next(new ErrorHandler('Not authorized to access this route', 401));
  }

  const user = await User.findById(userId);
  if (!user) {
    return next(new ErrorHandler('User not found', 404));
  }

  req.user = user;
  next();
});

// Authorize specific roles
exports.authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return next(
        new ErrorHandler(
          `User role '${req.user.role}' is not authorized to access this route`,
          403
        )
      );
    }
    next();
  };
};
