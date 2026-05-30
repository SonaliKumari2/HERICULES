/**
 * AUTHORIZATION (RBAC) — "What can you access?"
 *
 * Role is stored in JWT payload and on req.user after verifyToken.
 * Example: only admin can delete listings.
 *
 *   router.delete('/:id', verifyToken, restrictTo('admin'), deleteHotel);
 *
 * Returns 403 if role does not match (not 401 — user is authenticated but forbidden).
 */
const AppError = require('../utils/AppError');

exports.restrictTo =
  (...roles) =>
  (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return next(new AppError('You do not have permission to perform this action', 403));
    }
    next();
  };
