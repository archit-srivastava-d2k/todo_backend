const jwt = require('jsonwebtoken');

const authMiddleware = (req, res, next) => {
  // 1. Read Authorization header
  const authHeader = req.headers.authorization;

  // 2. Check if header exists
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      message: 'Authentication required'
    });
  }

  // 3. Extract token
  const token = authHeader.split(' ')[1];

  try {
    // 4. Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // 5. Attach user info to request
    req.user = decoded; // { userId, iat, exp }

    // 6. Continue
    next();
  } catch (error) {
    return res.status(401).json({
      message: 'Invalid or expired token'
    });
  }
};

module.exports = authMiddleware;
