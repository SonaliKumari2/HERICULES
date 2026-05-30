/**
 * Restaurant routes — GET public; POST/PATCH/DELETE require admin (verifyToken + restrictTo).
 */
const express = require('express');
const ctrl = require('../controllers/restaurantController');
const { verifyToken } = require('../middleware/verifyToken');
const { restrictTo } = require('../middleware/restrictTo');
const { restaurantRules } = require('../middleware/validators/resourceValidators');

const router = express.Router();

router
  .route('/')
  .get(ctrl.getAllRestaurants)
  .post(verifyToken, restrictTo('admin'), restaurantRules, ctrl.createRestaurant);

router
  .route('/:id')
  .get(ctrl.getRestaurant)
  .patch(verifyToken, restrictTo('admin'), ctrl.updateRestaurant)
  .delete(verifyToken, restrictTo('admin'), ctrl.deleteRestaurant);

module.exports = router;
