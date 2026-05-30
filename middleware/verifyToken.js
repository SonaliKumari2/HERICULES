/**
 * AUTHENTICATION — "Who are you?"
 *
 * JWT flow:
 * 1. Client sends Authorization: Bearer <token> (attached by Axios interceptor)
 * 2. Server verifies signature + expiry with JWT_SECRET
 * 3. Payload contains userId + role (set in utils/signToken.js)
 * 4. Load user from DB → attach to req.user for downstream middleware/controllers
 *
 * Stateless: no server-side session store required.
 */
const jwt = require('jsonwebtoken');
const catchAsync = require('../utils/catchAsync');
const AppError = require('../utils/AppError');
const User = require('../models/User');

exports.verifyToken = catchAsync(async (req, res, next) => {
  let token;
  if (req.headers.authorization?.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return next(new AppError('Authentication required. Please log in.', 401));
  }

  let decoded;
  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET);
  } catch {
    return next(new AppError('Invalid or expired token. Please log in again.', 401));
  }

  const userId = decoded.userId || decoded.id;
  const user = await User.findById(userId);
  if (!user) {
    return next(new AppError('User belonging to this token no longer exists.', 401));
  }

  req.user = user;
  next();
});
