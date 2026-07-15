const catchAsync = require('../../shared/utils/catchAsync');
const ApiResponse = require('../../shared/utils/ApiResponse');
const leadService = require('./service');

const create = catchAsync(async (req, res) => {
  const lead = await leadService.createLead(req.body);
  new ApiResponse(201, lead, 'Thank you, we will contact you shortly').send(res);
});

const list = catchAsync(async (req, res) => {
  const { items, meta } = await leadService.listLeads(req.query);
  new ApiResponse(200, items, 'Leads fetched', meta).send(res);
});

const getById = catchAsync(async (req, res) => {
  const lead = await leadService.getLeadById(req.params.id);
  new ApiResponse(200, lead, 'Lead fetched').send(res);
});

const updateStatus = catchAsync(async (req, res) => {
  const lead = await leadService.updateStatus(req.params.id, req.body.status);
  new ApiResponse(200, lead, 'Lead status updated').send(res);
});

const remove = catchAsync(async (req, res) => {
  await leadService.deleteLead(req.params.id);
  new ApiResponse(200, null, 'Lead deleted').send(res);
});

module.exports = { create, list, getById, updateStatus, remove };
