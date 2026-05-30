/**
 * JWT signing — payload embeds userId + role for stateless auth & RBAC.
 *
 * Structure: header.payload.signature
 * Expiry: 7 days (JWT_EXPIRES_IN) — after expiry, API returns 401;
 *   Axios interceptor clears localStorage and redirects to login.
 *
 * Why JWT: no server session store; each request is self-contained.
 */
const jwt = require('jsonwebtoken');

module.exports = (user) => {
  if (!process.env.JWT_SECRET) {
    throw new Error('JWT_SECRET is not defined');
  }
  return jwt.sign(
    { userId: user._id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  );
};
