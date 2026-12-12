const jwt = require('jsonwebtoken');

const requireAuth = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Access denied. Token missing.' });
  }

  const token = authHeader.split(' ')[1];
  try {
    req.user = jwt.verify(
      token,
      process.env.JWT_SECRET || 'cs499_super_secret_signing_key_2026'
    );
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Invalid or expired token.' });
  }
};

module.exports = { requireAuth };



