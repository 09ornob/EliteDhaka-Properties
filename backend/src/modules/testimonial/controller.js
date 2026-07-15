const catchAsync = require('../../shared/utils/catchAsync');
const ApiResponse = require('../../shared/utils/ApiResponse');
const testimonialService = require('./service');
const { toPublicUrl } = require('../../shared/middlewares/upload.middleware');

const list = catchAsync(async (req, res) => {
  const { items, meta } = await testimonialService.listTestimonials(req.query, { activeOnly: req.query.public === 'true' });
  new ApiResponse(200, items, 'Testimonials fetched', meta).send(res);
});

const getById = catchAsync(async (req, res) => {
  const testimonial = await testimonialService.getTestimonialById(req.params.id);
  new ApiResponse(200, testimonial, 'Testimonial fetched').send(res);
});

const create = catchAsync(async (req, res) => {
  const photoUrl = req.file ? toPublicUrl(req.file.path) : undefined;
  const testimonial = await testimonialService.createTestimonial(req.body, photoUrl);
  new ApiResponse(201, testimonial, 'Testimonial created successfully').send(res);
});

const update = catchAsync(async (req, res) => {
  const photoUrl = req.file ? toPublicUrl(req.file.path) : undefined;
  const testimonial = await testimonialService.updateTestimonial(req.params.id, req.body, photoUrl);
  new ApiResponse(200, testimonial, 'Testimonial updated successfully').send(res);
});

const remove = catchAsync(async (req, res) => {
  await testimonialService.deleteTestimonial(req.params.id);
  new ApiResponse(200, null, 'Testimonial deleted').send(res);
});

module.exports = { list, getById, create, update, remove };
