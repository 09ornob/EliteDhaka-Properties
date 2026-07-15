const { z } = require('zod');

const jsonField = (schema) =>
  z.preprocess((val) => {
    if (typeof val !== 'string') return val;
    try {
      return JSON.parse(val);
    } catch {
      return val;
    }
  }, schema);

const socialLinksSchema = z
  .object({
    facebook: z.string().optional(),
    instagram: z.string().optional(),
    linkedin: z.string().optional(),
    twitter: z.string().optional(),
  })
  .optional();

const baseShape = {
  name: z.string().min(1, 'Name is required'),
  position: z.string().optional(),
  bio: z.string().optional(),
  experience: z.string().optional(),
  phone: z.string().min(6, 'A valid phone number is required'),
  email: z.string().email().optional().or(z.literal('')),
  whatsapp: z.string().optional(),
  socialLinks: jsonField(socialLinksSchema),
  specialization: jsonField(z.array(z.string()).optional()),
  displayOrder: z.coerce.number().optional(),
  isActive: z
    .union([z.boolean(), z.string()])
    .transform((val) => val === true || val === 'true')
    .optional(),
};

const createAgentSchema = { body: z.object(baseShape) };
const updateAgentSchema = {
  body: z.object(Object.fromEntries(Object.entries(baseShape).map(([k, s]) => [k, s.optional ? s.optional() : s]))),
};

module.exports = { createAgentSchema, updateAgentSchema };
