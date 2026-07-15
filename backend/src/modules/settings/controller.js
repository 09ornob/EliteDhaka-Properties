const catchAsync = require('../../shared/utils/catchAsync');
const ApiResponse = require('../../shared/utils/ApiResponse');
const settingsService = require('./service');
const { toPublicUrl } = require('../../shared/middlewares/upload.middleware');

const get = catchAsync(async (req, res) => {
  const settings = await settingsService.getSettings();
  new ApiResponse(200, settings, 'Settings fetched').send(res);
});

const update = catchAsync(async (req, res) => {
  const logoUrl = req.file ? toPublicUrl(req.file.path) : undefined;
  const settings = await settingsService.updateSettings(req.body, logoUrl);
  new ApiResponse(200, settings, 'Settings updated successfully').send(res);
});

module.exports = { get, update };
