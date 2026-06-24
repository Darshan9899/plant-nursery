const express = require('express');
const router = express.Router();
const {
  createReview,
  getPlantReviews,
  getUserReviews,
  deleteReview
} = require('../controllers/reviewController');
const { protect } = require('../middleware/auth');

router.post('/', protect, createReview);
router.get('/plant/:plantId', getPlantReviews);
router.get('/user', protect, getUserReviews);
router.delete('/:id', protect, deleteReview);

module.exports = router;
