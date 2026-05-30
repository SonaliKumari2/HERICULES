/**
 * catchAsync — wraps async route handlers so errors reach errorHandler via next(err).
 * Avoids try/catch in every controller function.
 */
module.exports = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};
