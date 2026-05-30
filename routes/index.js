/**
 * routes/index.js — Central API router (mounts all 4 resource modules + auth).
 * Each resource module uses the same RBAC pattern: GET public, writes admin-only.
 */
const express = require('express');
const authRoutes = require('./authRoutes');
const hotelRoutes = require('./hotelRoutes');
const restaurantRoutes = require('./restaurantRoutes');
const cuisineRoutes = require('./cuisineRoutes');
const monumentRoutes = require('./monumentRoutes');

const router = express.Router();

router.use('/auth', authRoutes);
router.use('/hotels', hotelRoutes);
router.use('/restaurants', restaurantRoutes);
router.use('/cuisines', cuisineRoutes);
router.use('/monuments', monumentRoutes);

module.exports = router;
