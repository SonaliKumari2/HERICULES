/**
 * express-validator middleware — collects validation errors into AppError(400).
 */
const { validationResult } = require('express-validator');
const AppError = require('../utils/AppError');

exports.validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const message = errors.array().map((e) => e.msg).join('. ');
    return next(new AppError(message, 400));
  }
  next();
};
