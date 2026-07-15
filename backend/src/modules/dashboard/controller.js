const catchAsync = require('../../shared/utils/catchAsync');
const ApiResponse = require('../../shared/utils/ApiResponse');
const dashboardService = require('./service');

const overview = catchAsync(async (req, res) => {
  const data = await dashboardService.getOverview();
  new ApiResponse(200, data, 'Dashboard overview fetched').send(res);
});

const stats = catchAsync(async (req, res) => {
  const data = await dashboardService.getStats();
  new ApiResponse(200, data, 'Dashboard stats fetched').send(res);
});

const recentLeads = catchAsync(async (req, res) => {
  const limit = Number(req.query.limit) || 5;
  const data = await dashboardService.getRecentLeads(limit);
  new ApiResponse(200, data, 'Recent leads fetched').send(res);
});

const recentInquiries = catchAsync(async (req, res) => {
  const limit = Number(req.query.limit) || 5;
  const data = await dashboardService.getRecentPropertyInquiries(limit);
  new ApiResponse(200, data, 'Recent property inquiries fetched').send(res);
});

module.exports = { overview, stats, recentLeads, recentInquiries };
