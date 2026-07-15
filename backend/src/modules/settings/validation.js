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

const updateSettingsSchema = {
  body: z.object({
    companyName: z.string().optional(),
    phone: z.string().optional(),
    email: z.string().email().optional().or(z.literal('')),
    address: z.string().optional(),
    businessHours: z.string().optional(),
    socialLinks: jsonField(
      z
        .object({
          facebook: z.string().optional(),
          instagram: z.string().optional(),
          linkedin: z.string().optional(),
          whatsapp: z.string().optional(),
        })
        .optional()
    ),
    googleMapsEmbed: z.string().optional(),
  }),
};

module.exports = { updateSettingsSchema };
