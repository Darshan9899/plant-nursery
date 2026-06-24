const express = require('express');
const router = express.Router();
const {
  getAllServices,
  getServiceById,
  createService,
  updateService,
  deleteService
} = require('../controllers/serviceController');
const { protect, authorize } = require('../middleware/auth');
const upload = require('../middleware/multer');

// Public routes
router.get('/', getAllServices);
router.get('/:id', getServiceById);

// Admin routes
router.post('/', protect, authorize('user_admin', 'super_admin'), upload.single('image'), createService);
router.put('/:id', protect, authorize('user_admin', 'super_admin'), upload.single('image'), updateService);
router.delete('/:id', protect, authorize('user_admin', 'super_admin'), deleteService);

module.exports = router;
