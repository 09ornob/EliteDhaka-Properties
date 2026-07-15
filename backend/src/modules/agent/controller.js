const catchAsync = require('../../shared/utils/catchAsync');
const ApiResponse = require('../../shared/utils/ApiResponse');
const agentService = require('./service');
const { toPublicUrl } = require('../../shared/middlewares/upload.middleware');

const list = catchAsync(async (req, res) => {
  const { items, meta } = await agentService.listAgents(req.query, { activeOnly: req.query.public === 'true' });
  new ApiResponse(200, items, 'Agents fetched', meta).send(res);
});

const getById = catchAsync(async (req, res) => {
  const agent = await agentService.getAgentById(req.params.id);
  new ApiResponse(200, agent, 'Agent fetched').send(res);
});

const create = catchAsync(async (req, res) => {
  const photoUrl = req.file ? toPublicUrl(req.file.path) : undefined;
  const agent = await agentService.createAgent(req.body, photoUrl);
  new ApiResponse(201, agent, 'Agent created successfully').send(res);
});

const update = catchAsync(async (req, res) => {
  const photoUrl = req.file ? toPublicUrl(req.file.path) : undefined;
  const agent = await agentService.updateAgent(req.params.id, req.body, photoUrl);
  new ApiResponse(200, agent, 'Agent updated successfully').send(res);
});

const remove = catchAsync(async (req, res) => {
  await agentService.deleteAgent(req.params.id);
  new ApiResponse(200, null, 'Agent deleted').send(res);
});

module.exports = { list, getById, create, update, remove };
