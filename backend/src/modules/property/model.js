const mongoose = require('mongoose');

const PROPERTY_TYPES = ['Apartment', 'House', 'Land', 'Commercial', 'Office', 'Shop', 'Villa', 'Duplex'];
const CATEGORIES = ['Residential', 'Commercial', 'Land'];
const PROPERTY_STATUSES = ['For Sale', 'For Rent', 'Sold', 'Rented'];
const COMPLETION_STATUSES = ['Ready', 'Under Construction', 'New Project'];

const amenitiesSchema = new mongoose.Schema(
  {
    lift: { type: Boolean, default: false },
    generator: { type: Boolean, default: false },
    parking: { type: Boolean, default: false },
    security: { type: Boolean, default: false },
    mosque: { type: Boolean, default: false },
    gym: { type: Boolean, default: false },
    communitySpace: { type: Boolean, default: false },
    custom: [{ type: String, trim: true }],
  },
  { _id: false }
);

const mediaSchema = new mongoose.Schema(
  {
    mainImage: { type: String, default: null }, // public URL
    gallery: [{ type: String }],
    floorPlans: [{ type: String }],
    videos: [{ type: String }], // YouTube/Vimeo URLs or hosted video URLs
  },
  { _id: false }
);

const documentsSchema = new mongoose.Schema(
  {
    brochure: { type: String, default: null }, // PDF URL
    floorPlanPdf: { type: String, default: null }, // PDF URL
  },
  { _id: false }
);

const coordinatesSchema = new mongoose.Schema(
  {
    lat: { type: Number },
    lng: { type: Number },
  },
  { _id: false }
);

const propertySchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, index: true },

    propertyType: { type: String, enum: PROPERTY_TYPES, required: true },
    category: { type: String, enum: CATEGORIES, required: true },

    description: { type: String, required: true },
    shortDescription: { type: String, maxlength: 300 },

    price: { type: Number, required: true, min: 0 },

    location: { type: String, required: true, trim: true },
    city: { type: String, required: true, trim: true, index: true },
    area: { type: String, trim: true },
    address: { type: String, trim: true },

    bedrooms: { type: Number, min: 0, default: 0 },
    bathrooms: { type: Number, min: 0, default: 0 },
    floorArea: { type: Number, min: 0 }, // in sqft

    propertyStatus: { type: String, enum: PROPERTY_STATUSES, required: true },
    completionStatus: { type: String, enum: COMPLETION_STATUSES, required: true },

    googleMapCoordinates: { type: coordinatesSchema, default: () => ({}) },

    isFeatured: { type: Boolean, default: false },
    isNewProject: { type: Boolean, default: false },
    isOngoingProject: { type: Boolean, default: false },
    isReadyProperty: { type: Boolean, default: false },
    isInvestmentOpportunity: { type: Boolean, default: false },

    media: { type: mediaSchema, default: () => ({}) },
    amenities: { type: amenitiesSchema, default: () => ({}) },
    documents: { type: documentsSchema, default: () => ({}) },

    viewCount: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

propertySchema.index({ title: 'text', description: 'text', location: 'text', city: 'text' });
propertySchema.index({ propertyType: 1, propertyStatus: 1, isFeatured: 1 });

propertySchema.statics.PROPERTY_TYPES = PROPERTY_TYPES;
propertySchema.statics.CATEGORIES = CATEGORIES;
propertySchema.statics.PROPERTY_STATUSES = PROPERTY_STATUSES;
propertySchema.statics.COMPLETION_STATUSES = COMPLETION_STATUSES;

module.exports = mongoose.model('Property', propertySchema);
