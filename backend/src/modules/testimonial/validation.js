const { z } = require('zod');

const coercedBoolean = z
  .union([z.boolean(), z.string()])
  .transform((val) => val === true || val === 'true')
  .optional();

const baseShape = {
  clientName: z.string().min(1, 'Client name is required'),
  rating: z.coerce.number().min(1).max(5),
  review: z.string().min(1, 'Review is required'),
  displayOrder: z.coerce.number().optional(),
  isFeatured: coercedBoolean,
};

const createTestimonialSchema = { body: z.object(baseShape) };
const updateTestimonialSchema = {
  body: z.object({ ...baseShape, rating: baseShape.rating.optional(), review: baseShape.review.optional(), clientName: baseShape.clientName.optional() }),
};

module.exports = { createTestimonialSchema, updateTestimonialSchema };
