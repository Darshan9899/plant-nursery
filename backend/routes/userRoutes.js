const express = require('express');
const router = express.Router();
const {
  getAllUsers,
  getUserById,
  updateUserRole,
  deactivateUser,
  activateUser,
  getDashboardStats,
  getUserStatistics
} = require('../controllers/userController');
const { protect, authorize } = require('../middleware/auth');

// Super Admin routes
router.get('/', protect, authorize('super_admin'), getAllUsers);
router.get('/stats', protect, authorize('super_admin'), getDashboardStats);
router.get('/statistics', protect, authorize('super_admin'), getUserStatistics);
router.get('/:id', protect, authorize('super_admin'), getUserById);
router.put('/:id/role', protect, authorize('super_admin'), updateUserRole);
router.put('/:id/deactivate', protect, authorize('super_admin'), deactivateUser);
router.put('/:id/activate', protect, authorize('super_admin'), activateUser);

module.exports = router;
