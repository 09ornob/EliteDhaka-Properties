const { z } = require('zod');

const subscribeSchema = {
  body: z.object({
    email: z.string().email('A valid email is required'),
  }),
};

const listQuerySchema = {
  query: z.object({
    page: z.string().optional(),
    limit: z.string().optional(),
    sort: z.string().optional(),
    search: z.string().optional(),
  }),
};

module.exports = { subscribeSchema, listQuerySchema };
