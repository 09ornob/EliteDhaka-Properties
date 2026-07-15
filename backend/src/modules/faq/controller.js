const catchAsync = require('../../shared/utils/catchAsync');
const ApiResponse = require('../../shared/utils/ApiResponse');
const faqService = require('./service');

const list = catchAsync(async (req, res) => {
  const faqs = await faqService.listFaqs({ activeOnly: req.query.public === 'true' });
  new ApiResponse(200, faqs, 'FAQs fetched').send(res);
});

const getById = catchAsync(async (req, res) => {
  const faq = await faqService.getFaqById(req.params.id);
  new ApiResponse(200, faq, 'FAQ fetched').send(res);
});

const create = catchAsync(async (req, res) => {
  const faq = await faqService.createFaq(req.body);
  new ApiResponse(201, faq, 'FAQ created successfully').send(res);
});

const update = catchAsync(async (req, res) => {
  const faq = await faqService.updateFaq(req.params.id, req.body);
  new ApiResponse(200, faq, 'FAQ updated successfully').send(res);
});

const remove = catchAsync(async (req, res) => {
  await faqService.deleteFaq(req.params.id);
  new ApiResponse(200, null, 'FAQ deleted').send(res);
});

module.exports = { list, getById, create, update, remove };
