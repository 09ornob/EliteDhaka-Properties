const Faq = require('./model');
const ApiError = require('../../shared/utils/ApiError');

async function listFaqs({ activeOnly = false } = {}) {
  const filter = activeOnly ? { isActive: true } : {};
  return Faq.find(filter).sort('displayOrder');
}

async function getFaqById(id) {
  const faq = await Faq.findById(id);
  if (!faq) throw ApiError.notFound('FAQ not found');
  return faq;
}

async function createFaq(data) {
  return Faq.create(data);
}

async function updateFaq(id, data) {
  const faq = await Faq.findByIdAndUpdate(id, data, { new: true });
  if (!faq) throw ApiError.notFound('FAQ not found');
  return faq;
}

async function deleteFaq(id) {
  const faq = await Faq.findByIdAndDelete(id);
  if (!faq) throw ApiError.notFound('FAQ not found');
}

module.exports = { listFaqs, getFaqById, createFaq, updateFaq, deleteFaq };
