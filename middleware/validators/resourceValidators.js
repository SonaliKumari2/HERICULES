/** Validation rules for create endpoints on each resource module. */
const { body } = require('express-validator');
const { validate } = require('../validate');

exports.hotelRules = [
  body('name').trim().notEmpty().withMessage('Hotel name is required'),
  body('city').trim().notEmpty().withMessage('City is required'),
  body('state').trim().notEmpty().withMessage('State is required'),
  validate,
];

exports.restaurantRules = [
  body('name').trim().notEmpty().withMessage('Restaurant name is required'),
  body('city').trim().notEmpty().withMessage('City is required'),
  validate,
];

exports.cuisineRules = [
  body('name').trim().notEmpty().withMessage('Cuisine name is required'),
  body('state').trim().notEmpty().withMessage('State is required'),
  validate,
];

exports.monumentRules = [
  body('name').trim().notEmpty().withMessage('Monument name is required'),
  body('state').trim().notEmpty().withMessage('State is required'),
  validate,
];
