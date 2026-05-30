/**
 * Auth controller — register, login, getMe
 *
 * Register: password hashed in User model pre-save (bcrypt).
 * Login: comparePassword → signToken (JWT with userId + role) → client stores token.
 * Subsequent requests: Axios interceptor attaches Bearer token automatically.
 */
const User = require('../models/User');
const catchAsync = require('../utils/catchAsync');
const AppError = require('../utils/AppError');
const signToken = require('../utils/signToken');

const sendAuthResponse = (user, statusCode, res) => {
  const token = signToken(user);
  res.status(statusCode).json({
    status: 'success',
    token,
    data: {
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    },
  });
};

exports.register = catchAsync(async (req, res, next) => {
  const { name, email, password } = req.body;
  if (await User.findOne({ email })) {
    return next(new AppError('Email already registered', 400));
  }
  const user = await User.create({ name, email, password, role: 'user' });
  sendAuthResponse(user, 201, res);
});

exports.login = catchAsync(async (req, res, next) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email }).select('+password');
  if (!user || !(await user.comparePassword(password))) {
    return next(new AppError('Incorrect email or password', 401));
  }
  sendAuthResponse(user, 200, res);
});

exports.logout = (req, res) => {
  res.status(200).json({ status: 'success', message: 'Logged out successfully' });
};

exports.getMe = catchAsync(async (req, res) => {
  res.status(200).json({
    status: 'success',
    data: {
      user: {
        id: req.user._id,
        name: req.user.name,
        email: req.user.email,
        role: req.user.role,
      },
    },
  });
});
