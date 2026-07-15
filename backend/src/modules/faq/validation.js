const { z } = require('zod');

const createFaqSchema = {
  body: z.object({
    question: z.string().min(1, 'Question is required'),
    answer: z.string().min(1, 'Answer is required'),
    displayOrder: z.coerce.number().optional(),
    isActive: z.boolean().optional(),
  }),
};

const updateFaqSchema = {
  body: z.object({
    question: z.string().min(1).optional(),
    answer: z.string().min(1).optional(),
    displayOrder: z.coerce.number().optional(),
    isActive: z.boolean().optional(),
  }),
};

module.exports = { createFaqSchema, updateFaqSchema };
