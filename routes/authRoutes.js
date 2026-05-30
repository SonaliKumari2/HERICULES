/**
 * Auth routes — register/login are public; /me requires verifyToken (JWT).
 */
const express = require('express');
const authController = require('../controllers/authController');
const { verifyToken } = require('../middleware/verifyToken');
const { registerRules, loginRules } = require('../middleware/validators/authValidators');

const router = express.Router();

router.post('/register', registerRules, authController.register);
router.post('/login', loginRules, authController.login);
router.post('/logout', authController.logout);
router.get('/me', verifyToken, authController.getMe);

module.exports = router;
