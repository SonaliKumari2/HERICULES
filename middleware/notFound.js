/** 404 handler — runs before errorHandler when no route matches. */
const AppError = require('../utils/AppError');

module.exports = (req, res, next) => {
  next(new AppError(`Cannot find ${req.originalUrl} on this server`, 404));
};
