const express = require('express');
const router = express.Router();
const {
  getAllPlants,
  getPlantById,
  createPlant,
  updatePlant,
  deletePlant,
  getPlantsByCategory
} = require('../controllers/plantController');
const { protect, authorize } = require('../middleware/auth');
const upload = require('../middleware/multer');

// Public routes
router.get('/', getAllPlants);
router.get('/:id', getPlantById);
router.get('/category/:category', getPlantsByCategory);

// Admin routes
router.post('/', protect, authorize('user_admin', 'super_admin'), upload.single('image'), createPlant);
router.put('/:id', protect, authorize('user_admin', 'super_admin'), upload.single('image'), updatePlant);
router.delete('/:id', protect, authorize('user_admin', 'super_admin'), deletePlant);

module.exports = router;
