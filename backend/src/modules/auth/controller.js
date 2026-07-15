const catchAsync = require('../../shared/utils/catchAsync');
const ApiResponse = require('../../shared/utils/ApiResponse');
const authService = require('./service');

const login = catchAsync(async (req, res) => {
  const { email, password } = req.body;
  const result = await authService.login(email, password);
  new ApiResponse(200, result, 'Login successful').send(res);
});

const refreshToken = catchAsync(async (req, res) => {
  const result = await authService.refreshAccessToken(req.body.refreshToken);
  new ApiResponse(200, result, 'Access token refreshed').send(res);
});

const logout = catchAsync(async (req, res) => {
  await authService.logout(req.admin._id);
  new ApiResponse(200, null, 'Logged out successfully').send(res);
});

const forgotPassword = catchAsync(async (req, res) => {
  await authService.forgotPassword(req.body.email);
  new ApiResponse(200, null, 'If that email exists, a reset link has been sent').send(res);
});

const resetPassword = catchAsync(async (req, res) => {
  await authService.resetPassword(req.params.token, req.body.password);
  new ApiResponse(200, null, 'Password has been reset, please log in again').send(res);
});

const changePassword = catchAsync(async (req, res) => {
  await authService.changePassword(req.admin._id, req.body.currentPassword, req.body.newPassword);
  new ApiResponse(200, null, 'Password changed successfully').send(res);
});

const getMe = catchAsync(async (req, res) => {
  new ApiResponse(200, req.admin, 'Current admin').send(res);
});

module.exports = { login, refreshToken, logout, forgotPassword, resetPassword, changePassword, getMe };
