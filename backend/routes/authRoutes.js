const express = require('express');
const router = express.Router();
const { register, login, getCurrentUser, updateProfile, logout } = require('../controllers/authController');
const { protect } = require('../middleware/auth');
const upload = require('../middleware/multer');

// Register
router.post('/register', register);

// Login
router.post('/login', login);

// Get current user (Protected)
router.get('/me', protect, getCurrentUser);

// Logout
router.post('/logout', protect, logout);

// Update profile
router.put('/profile', protect, upload.single('profileImage'), updateProfile);

module.exports = router;
