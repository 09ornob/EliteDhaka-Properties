const Agent = require('./model');
const ApiError = require('../../shared/utils/ApiError');
const { buildPagination, buildSort, buildSearch, buildMeta } = require('../../shared/utils/queryBuilder');

const SEARCHABLE_FIELDS = ['name', 'position', 'email', 'phone'];

async function listAgents(query, { activeOnly = false } = {}) {
  const { page, limit, skip } = buildPagination(query);
  const sort = buildSort(query, 'displayOrder');
  const filter = { ...buildSearch(query, SEARCHABLE_FIELDS) };
  if (activeOnly) filter.isActive = true;

  const [items, total] = await Promise.all([
    Agent.find(filter).sort(sort).skip(skip).limit(limit),
    Agent.countDocuments(filter),
  ]);

  return { items, meta: buildMeta({ page, limit, total }) };
}

async function getAgentById(id) {
  const agent = await Agent.findById(id);
  if (!agent) throw ApiError.notFound('Agent not found');
  return agent;
}

async function createAgent(data, photoUrl) {
  return Agent.create({ ...data, ...(photoUrl ? { photo: photoUrl } : {}) });
}

async function updateAgent(id, data, photoUrl) {
  const agent = await Agent.findById(id);
  if (!agent) throw ApiError.notFound('Agent not found');

  if (data.socialLinks) agent.socialLinks = { ...agent.socialLinks?.toObject?.(), ...data.socialLinks };
  delete data.socialLinks;

  Object.assign(agent, data);
  if (photoUrl) agent.photo = photoUrl;

  await agent.save();
  return agent;
}

async function deleteAgent(id) {
  const agent = await Agent.findByIdAndDelete(id);
  if (!agent) throw ApiError.notFound('Agent not found');
}

module.exports = { listAgents, getAgentById, createAgent, updateAgent, deleteAgent };
