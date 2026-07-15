const catchAsync = require('../utils/catchAsync');
const ApiError = require('../utils/ApiError');
const { verifyAccessToken } = require('../utils/generateTokens');
const Admin = require('../../modules/auth/model');

/**
 * Protects a route: requires a valid Bearer access token and an Admin that
 * still exists. Attaches the admin document (minus password) to req.admin.
 */
const protect = catchAsync(async (req, res, next) => {
  const header = req.headers.authorization;

  if (!header || !header.startsWith('Bearer ')) {
    throw ApiError.unauthorized('Authentication token missing');
  }

  const token = header.split(' ')[1];

  let decoded;
  try {
    decoded = verifyAccessToken(token);
  } catch (err) {
    if (err.name === 'TokenExpiredError') {
      throw ApiError.unauthorized('Access token expired');
    }
    throw ApiError.unauthorized('Invalid access token');
  }

  const admin = await Admin.findById(decoded.sub).select('-password -refreshToken');
  if (!admin) {
    throw ApiError.unauthorized('Admin account no longer exists');
  }

  req.admin = admin;
  next();
});

module.exports = { protect };
