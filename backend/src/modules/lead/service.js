const Lead = require('./model');
const Property = require('../property/model');
const ApiError = require('../../shared/utils/ApiError');
const sendEmail = require('../../shared/utils/sendEmail');
const config = require('../../shared/config/env');
const { buildPagination, buildSort, buildSearch, buildFilter, buildMeta } = require('../../shared/utils/queryBuilder');

const SEARCHABLE_FIELDS = ['name', 'phone', 'email', 'message'];
const FILTERABLE_FIELDS = ['status', 'source'];

async function createLead(data) {
  const lead = await Lead.create(data);

  // Best-effort notification — a failed email should never block lead capture.
  try {
    let propertyTitle = '';
    if (data.propertyInterest) {
      const property = await Property.findById(data.propertyInterest).select('title');
      propertyTitle = property ? ` (interested in: ${property.title})` : '';
    }
    await sendEmail({
      to: config.admin.email,
      subject: `New lead: ${lead.name}`,
      html: `<p>New ${lead.source} submission${propertyTitle}.</p><p><strong>Name:</strong> ${lead.name}<br/><strong>Phone:</strong> ${lead.phone}<br/><strong>Email:</strong> ${lead.email || '-'}<br/><strong>Budget:</strong> ${lead.budget || '-'}<br/><strong>Message:</strong> ${lead.message || '-'}</p>`,
    });
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error('[lead] notification email failed:', err.message);
  }

  return lead;
}

async function listLeads(query) {
  const { page, limit, skip } = buildPagination(query);
  const sort = buildSort(query);
  const filter = { ...buildSearch(query, SEARCHABLE_FIELDS), ...buildFilter(query, FILTERABLE_FIELDS) };

  const [items, total] = await Promise.all([
    Lead.find(filter).populate('propertyInterest', 'title slug').sort(sort).skip(skip).limit(limit),
    Lead.countDocuments(filter),
  ]);

  return { items, meta: buildMeta({ page, limit, total }) };
}

async function getLeadById(id) {
  const lead = await Lead.findById(id).populate('propertyInterest', 'title slug');
  if (!lead) throw ApiError.notFound('Lead not found');
  return lead;
}

async function updateStatus(id, status) {
  const lead = await Lead.findByIdAndUpdate(id, { status }, { new: true });
  if (!lead) throw ApiError.notFound('Lead not found');
  return lead;
}

async function deleteLead(id) {
  const lead = await Lead.findByIdAndDelete(id);
  if (!lead) throw ApiError.notFound('Lead not found');
}

module.exports = { createLead, listLeads, getLeadById, updateStatus, deleteLead };
