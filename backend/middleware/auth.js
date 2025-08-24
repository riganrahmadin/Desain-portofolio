const jwt = require('jsonwebtoken');
const asyncHandler = require('express-async-handler');

// Protect routes
const protect = asyncHandler(async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    // Set token from Bearer token in header
    token = req.headers.authorization.split(' ')[1];
  }
  // Set token from cookie
  else if (req.cookies.token) {
    token = req.cookies.token;
  }

  // Make sure token exists
  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Not authorized to access this route'
    });
  }

  try {
    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // For this portfolio, we'll use a simple admin check
    // In a real application, you would fetch user from database
    req.user = {
      id: decoded.id,
      isAdmin: decoded.isAdmin || false
    };

    next();
  } catch (err) {
    return res.status(401).json({
      success: false,
      message: 'Not authorized to access this route'
    });
  }
});

// Grant access to specific roles
const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'Not authorized to access this route'
      });
    }

    // For this portfolio, we'll check if user is admin
    if (roles.includes('admin') && !req.user.isAdmin) {
      return res.status(403).json({
        success: false,
        message: `User role is not authorized to access this route`
      });
    }

    next();
  };
};

// Optional auth - doesn't require authentication but adds user info if available
const optionalAuth = asyncHandler(async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    token = req.headers.authorization.split(' ')[1];
  } else if (req.cookies.token) {
    token = req.cookies.token;
  }

  if (token) {
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = {
        id: decoded.id,
        isAdmin: decoded.isAdmin || false
      };
    } catch (err) {
      // Token is invalid, but we don't throw an error
      // Just continue without user info
    }
  }

  next();
});

// Generate JWT Token
const generateToken = (payload) => {
  return jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || '30d'
  });
};

// Admin login route (simple implementation for portfolio)
const adminLogin = asyncHandler(async (req, res) => {
  const { username, password } = req.body;

  // Simple admin credentials check
  // In production, use proper password hashing and database storage
  if (
    username === process.env.ADMIN_USERNAME &&
    password === process.env.ADMIN_PASSWORD
  ) {
    const token = generateToken({
      id: 'admin',
      isAdmin: true
    });

    const options = {
      expires: new Date(
        Date.now() + (process.env.JWT_COOKIE_EXPIRE || 30) * 24 * 60 * 60 * 1000
      ),
      httpOnly: true
    };

    if (process.env.NODE_ENV === 'production') {
      options.secure = true;
    }

    res
      .status(200)
      .cookie('token', token, options)
      .json({
        success: true,
        token,
        user: {
          id: 'admin',
          username: 'admin',
          isAdmin: true
        }
      });
  } else {
    res.status(401).json({
      success: false,
      message: 'Invalid credentials'
    });
  }
});

// Admin logout
const adminLogout = asyncHandler(async (req, res) => {
  res.cookie('token', 'none', {
    expires: new Date(Date.now() + 10 * 1000),
    httpOnly: true
  });

  res.status(200).json({
    success: true,
    message: 'Logged out successfully'
  });
});

// Get current admin user
const getMe = asyncHandler(async (req, res) => {
  if (!req.user || !req.user.isAdmin) {
    return res.status(401).json({
      success: false,
      message: 'Not authorized'
    });
  }

  res.status(200).json({
    success: true,
    data: {
      id: req.user.id,
      username: 'admin',
      isAdmin: req.user.isAdmin
    }
  });
});

module.exports = {
  protect,
  authorize,
  optionalAuth,
  generateToken,
  adminLogin,
  adminLogout,
  getMe
};