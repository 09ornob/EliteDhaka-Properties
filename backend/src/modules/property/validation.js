const { z } = require('zod');
const Property = require('./model');

/**
 * Multipart/form-data always arrives as strings, and nested objects/arrays
 * (amenities, googleMapCoordinates, custom amenities) are sent JSON-stringified
 * by the frontend. These helpers normalize both before Zod validates types.
 */
const jsonField = (schema) =>
  z.preprocess((val) => {
    if (typeof val !== 'string') return val;
    try {
      return JSON.parse(val);
    } catch {
      return val;
    }
  }, schema);

const coercedBoolean = z
  .union([z.boolean(), z.string()])
  .transform((val) => val === true || val === 'true')
  .optional();

const coordinatesSchema = z
  .object({
    lat: z.coerce.number().optional(),
    lng: z.coerce.number().optional(),
  })
  .optional();

const amenitiesSchema = z
  .object({
    lift: z.boolean().optional(),
    generator: z.boolean().optional(),
    parking: z.boolean().optional(),
    security: z.boolean().optional(),
    mosque: z.boolean().optional(),
    gym: z.boolean().optional(),
    communitySpace: z.boolean().optional(),
    custom: z.array(z.string()).optional(),
  })
  .optional();

const baseShape = {
  title: z.string().min(3, 'Title must be at least 3 characters'),
  propertyType: z.enum(Property.PROPERTY_TYPES),
  category: z.enum(Property.CATEGORIES),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  shortDescription: z.string().max(300).optional(),
  price: z.coerce.number().min(0, 'Price must be a positive number'),
  location: z.string().min(1),
  city: z.string().min(1),
  area: z.string().optional(),
  address: z.string().optional(),
  bedrooms: z.coerce.number().min(0).optional(),
  bathrooms: z.coerce.number().min(0).optional(),
  floorArea: z.coerce.number().min(0).optional(),
  propertyStatus: z.enum(Property.PROPERTY_STATUSES),
  completionStatus: z.enum(Property.COMPLETION_STATUSES),
  googleMapCoordinates: jsonField(coordinatesSchema),
  isFeatured: coercedBoolean,
  isNewProject: coercedBoolean,
  isOngoingProject: coercedBoolean,
  isReadyProperty: coercedBoolean,
  isInvestmentOpportunity: coercedBoolean,
  amenities: jsonField(amenitiesSchema),
  videos: jsonField(z.array(z.string()).optional()),
};

const createPropertySchema = {
  body: z.object(baseShape),
};

const updatePropertySchema = {
  body: z.object(
    Object.fromEntries(Object.entries(baseShape).map(([key, schema]) => [key, schema.optional ? schema.optional() : schema]))
  ),
};

const listPropertyQuerySchema = {
  query: z.object({
    page: z.string().optional(),
    limit: z.string().optional(),
    sort: z.string().optional(),
    search: z.string().optional(),
    propertyType: z.string().optional(),
    category: z.string().optional(),
    propertyStatus: z.string().optional(),
    completionStatus: z.string().optional(),
    city: z.string().optional(),
    isFeatured: z.string().optional(),
    isNewProject: z.string().optional(),
    isOngoingProject: z.string().optional(),
    isReadyProperty: z.string().optional(),
    isInvestmentOpportunity: z.string().optional(),
    priceMin: z.string().optional(),
    priceMax: z.string().optional(),
    bedrooms: z.string().optional(),
  }),
};

module.exports = { createPropertySchema, updatePropertySchema, listPropertyQuerySchema };
