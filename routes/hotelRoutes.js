/**
 * Hotel routes — RBAC example for interviews:
 *   GET  → public (anyone can view)
 *   POST / PATCH / DELETE → verifyToken (auth) + restrictTo('admin') (authorization)
 *
 * Flow: Axios adds JWT → verifyToken sets req.user → restrictTo checks role
 */
const express = require('express');
const ctrl = require('../controllers/hotelController');
const { verifyToken } = require('../middleware/verifyToken');
const { restrictTo } = require('../middleware/restrictTo');
const { hotelRules } = require('../middleware/validators/resourceValidators');

const router = express.Router();

router
  .route('/')
  .get(ctrl.getAllHotels)
  .post(verifyToken, restrictTo('admin'), hotelRules, ctrl.createHotel);

router
  .route('/:id')
  .get(ctrl.getHotel)
  .patch(verifyToken, restrictTo('admin'), ctrl.updateHotel)
  .delete(verifyToken, restrictTo('admin'), ctrl.deleteHotel);

module.exports = router;
