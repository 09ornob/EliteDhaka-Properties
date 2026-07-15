const { z } = require('zod');
const Lead = require('./model');

const createLeadSchema = {
  body: z.object({
    name: z.string().min(1, 'Name is required'),
    phone: z.string().min(6, 'A valid phone number is required'),
    email: z.string().email().optional().or(z.literal('')),
    budget: z.string().optional(),
    propertyInterest: z.string().optional(),
    message: z.string().optional(),
    source: z.enum(Lead.SOURCES).optional(),
  }),
};

const updateStatusSchema = {
  body: z.object({
    status: z.enum(Lead.STATUSES),
  }),
};

const listLeadQuerySchema = {
  query: z.object({
    page: z.string().optional(),
    limit: z.string().optional(),
    sort: z.string().optional(),
    search: z.string().optional(),
    status: z.string().optional(),
    source: z.string().optional(),
  }),
};

module.exports = { createLeadSchema, updateStatusSchema, listLeadQuerySchema };
