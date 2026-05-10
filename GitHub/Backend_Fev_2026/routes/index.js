const express = require('express');
const router = express.Router();

// Import all routes
const authRoutes = require('./auth.routes');
const productRoutes = require('./product.routes');
const usersRoutes = require('./users.routes');
const veterinaryRoutes = require('./veterinary.routes');
const orderRoutes = require('./order.routes');
const reviewRoutes = require('./review.routes');
const complaintRoutes = require('./complaint.routes');

// API routes
router.use('/auth', authRoutes);
router.use('/products', productRoutes);
router.use('/users', usersRoutes);
router.use('/veterinary', veterinaryRoutes);
router.use('/orders', orderRoutes);
router.use('/reviews', reviewRoutes);
router.use('/complaints', complaintRoutes);

// Health check
router.get('/', (req, res) => {
  res.json({ 
    message: 'PetfoodTN API v2 - Veterinary & Profiles Ready',
    endpoints: {
      profiles: '/api/users/profile',
      veterinary: '/api/veterinary',
      auth: '/api/auth'
    }
  });
});

module.exports = router;
