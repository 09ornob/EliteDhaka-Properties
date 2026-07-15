const crypto = require('crypto');
const Admin = require('./model');
const ApiError = require('../../shared/utils/ApiError');
const sendEmail = require('../../shared/utils/sendEmail');
const config = require('../../shared/config/env');
const {
  generateAuthTokens,
  verifyRefreshToken,
  generateAccessToken,
} = require('../../shared/utils/generateTokens');

async function login(email, password) {
  const admin = await Admin.findOne({ email }).select('+password');
  if (!admin || !(await admin.comparePassword(password))) {
    throw ApiError.unauthorized('Invalid email or password');
  }

  const tokens = generateAuthTokens(admin);
  admin.refreshToken = tokens.refreshToken;
  admin.lastLoginAt = new Date();
  await admin.save();

  return {
    admin: { id: admin._id, name: admin.name, email: admin.email },
    ...tokens,
  };
}

async function refreshAccessToken(refreshToken) {
  let decoded;
  try {
    decoded = verifyRefreshToken(refreshToken);
  } catch (err) {
    throw ApiError.unauthorized('Invalid or expired refresh token');
  }

  const admin = await Admin.findById(decoded.sub).select('+refreshToken');
  if (!admin || admin.refreshToken !== refreshToken) {
    throw ApiError.unauthorized('Refresh token is no longer valid');
  }

  const accessToken = generateAccessToken({ sub: admin._id.toString(), email: admin.email, role: 'admin' });
  return { accessToken };
}

async function logout(adminId) {
  await Admin.findByIdAndUpdate(adminId, { $unset: { refreshToken: 1 } });
}

async function forgotPassword(email) {
  const admin = await Admin.findOne({ email });
  // Always respond as if it succeeded to avoid leaking which emails exist.
  if (!admin) return;

  const rawToken = crypto.randomBytes(32).toString('hex');
  admin.resetPasswordToken = crypto.createHash('sha256').update(rawToken).digest('hex');
  admin.resetPasswordExpires = new Date(Date.now() + 30 * 60 * 1000); // 30 minutes
  await admin.save();

  const resetUrl = `${config.clientUrl}/reset-password/${rawToken}`;
  await sendEmail({
    to: admin.email,
    subject: 'Reset your admin password',
    html: `<p>You requested a password reset.</p><p>Click <a href="${resetUrl}">here</a> to set a new password. This link expires in 30 minutes.</p><p>If you didn't request this, you can ignore this email.</p>`,
  });
}

async function resetPassword(rawToken, newPassword) {
  const hashedToken = crypto.createHash('sha256').update(rawToken).digest('hex');

  const admin = await Admin.findOne({
    resetPasswordToken: hashedToken,
    resetPasswordExpires: { $gt: new Date() },
  }).select('+resetPasswordToken +resetPasswordExpires');

  if (!admin) {
    throw ApiError.badRequest('Reset token is invalid or has expired');
  }

  admin.password = newPassword;
  admin.resetPasswordToken = undefined;
  admin.resetPasswordExpires = undefined;
  admin.refreshToken = undefined; // force re-login everywhere
  await admin.save();
}

async function changePassword(adminId, currentPassword, newPassword) {
  const admin = await Admin.findById(adminId).select('+password');
  if (!admin || !(await admin.comparePassword(currentPassword))) {
    throw ApiError.unauthorized('Current password is incorrect');
  }

  admin.password = newPassword;
  admin.refreshToken = undefined;
  await admin.save();
}

module.exports = {
  login,
  refreshAccessToken,
  logout,
  forgotPassword,
  resetPassword,
  changePassword,
};
