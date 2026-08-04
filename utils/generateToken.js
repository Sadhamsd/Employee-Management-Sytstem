const jwt = require('jsonwebtoken');

/**
 * Generate a JWT token signed with JWT_SECRET
 * @param {string} id - User MongoDB ID
 * @param {string} role - User role (e.g. 'admin')
 * @returns {string} Signed JWT token string
 */
const generateToken = (id, role = 'admin') => {
  return jwt.sign(
    { id, role },
    process.env.JWT_SECRET || 'fallback_secret_key',
    { expiresIn: '30d' }
  );
};

module.exports = generateToken;
