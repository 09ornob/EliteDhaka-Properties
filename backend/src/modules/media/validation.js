const { z } = require('zod');

const uploadSchema = {
  body: z.object({
    folder: z.string().optional(),
  }),
};

const renameSchema = {
  body: z.object({
    fileName: z.string().min(1, 'File name is required'),
  }),
};

const listQuerySchema = {
  query: z.object({
    page: z.string().optional(),
    limit: z.string().optional(),
    search: z.string().optional(),
    folder: z.string().optional(),
  }),
};

module.exports = { uploadSchema, renameSchema, listQuerySchema };
