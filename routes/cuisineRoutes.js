/**
 * Cuisine routes — GET public; POST/PATCH/DELETE require admin (verifyToken + restrictTo).
 */
const express = require('express');
const ctrl = require('../controllers/cuisineController');
const { verifyToken } = require('../middleware/verifyToken');
const { restrictTo } = require('../middleware/restrictTo');
const { cuisineRules } = require('../middleware/validators/resourceValidators');

const router = express.Router();

router.route('/').get(ctrl.getAllCuisines).post(verifyToken, restrictTo('admin'), cuisineRules, ctrl.createCuisine);
router
  .route('/:id')
  .get(ctrl.getCuisine)
  .patch(verifyToken, restrictTo('admin'), ctrl.updateCuisine)
  .delete(verifyToken, restrictTo('admin'), ctrl.deleteCuisine);

module.exports = router;
