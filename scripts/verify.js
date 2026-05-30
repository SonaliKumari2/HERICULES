/** Smoke test — requires core backend modules load without syntax errors. */
require('dotenv').config();
process.env.JWT_SECRET = process.env.JWT_SECRET || 'verify_secret';

const modules = [
  'factory/handlerFactory',
  'routes/index',
  'controllers/hotelController',
  'controllers/restaurantController',
  'controllers/cuisineController',
  'controllers/monumentController',
  'controllers/authController',
  'middleware/verifyToken',
  'middleware/restrictTo',
  'middleware/errorHandler',
];

let ok = true;
modules.forEach((name) => {
  try {
    require(`../${name}`);
    console.log('OK ', name);
  } catch (e) {
    ok = false;
    console.error('FAIL', name, '-', e.message);
  }
});

process.exit(ok ? 0 : 1);
