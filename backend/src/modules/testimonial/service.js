const Testimonial = require('./model');
const ApiError = require('../../shared/utils/ApiError');
const { buildPagination, buildSort, buildMeta } = require('../../shared/utils/queryBuilder');

async function listTestimonials(query, { activeOnly = false } = {}) {
  const { page, limit, skip } = buildPagination(query);
  const sort = buildSort(query, 'displayOrder');
  const filter = activeOnly ? { isFeatured: true } : {};

  const [items, total] = await Promise.all([
    Testimonial.find(filter).sort(sort).skip(skip).limit(limit),
    Testimonial.countDocuments(filter),
  ]);

  return { items, meta: buildMeta({ page, limit, total }) };
}

async function getTestimonialById(id) {
  const testimonial = await Testimonial.findById(id);
  if (!testimonial) throw ApiError.notFound('Testimonial not found');
  return testimonial;
}

async function createTestimonial(data, photoUrl) {
  return Testimonial.create({ ...data, ...(photoUrl ? { photo: photoUrl } : {}) });
}

async function updateTestimonial(id, data, photoUrl) {
  const testimonial = await Testimonial.findByIdAndUpdate(
    id,
    { ...data, ...(photoUrl ? { photo: photoUrl } : {}) },
    { new: true }
  );
  if (!testimonial) throw ApiError.notFound('Testimonial not found');
  return testimonial;
}

async function deleteTestimonial(id) {
  const testimonial = await Testimonial.findByIdAndDelete(id);
  if (!testimonial) throw ApiError.notFound('Testimonial not found');
}

module.exports = { listTestimonials, getTestimonialById, createTestimonial, updateTestimonial, deleteTestimonial };
