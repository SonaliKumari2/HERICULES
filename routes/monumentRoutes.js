/**
 * Monument routes — GET public; POST/PATCH/DELETE require admin (verifyToken + restrictTo).
 */
const express = require('express');
const ctrl = require('../controllers/monumentController');
const { verifyToken } = require('../middleware/verifyToken');
const { restrictTo } = require('../middleware/restrictTo');
const { monumentRules } = require('../middleware/validators/resourceValidators');

const router = express.Router();

router.route('/').get(ctrl.getAllMonuments).post(verifyToken, restrictTo('admin'), monumentRules, ctrl.createMonument);
router
  .route('/:id')
  .get(ctrl.getMonument)
  .patch(verifyToken, restrictTo('admin'), ctrl.updateMonument)
  .delete(verifyToken, restrictTo('admin'), ctrl.deleteMonument);

module.exports = router;
