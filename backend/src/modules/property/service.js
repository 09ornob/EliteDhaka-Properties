const fs = require('fs/promises');
const path = require('path');
const Property = require('./model');
const ApiError = require('../../shared/utils/ApiError');
const { buildSlug } = require('../../shared/utils/slugify');
const { buildPagination, buildSort, buildSearch, buildFilter, buildMeta } = require('../../shared/utils/queryBuilder');

const SEARCHABLE_FIELDS = ['title', 'description', 'location', 'city', 'address'];
const FILTERABLE_FIELDS = [
  'propertyType',
  'category',
  'propertyStatus',
  'completionStatus',
  'city',
  'isFeatured',
  'isNewProject',
  'isOngoingProject',
  'isReadyProperty',
  'isInvestmentOpportunity',
  'bedrooms',
  'priceMin',
  'priceMax',
];

async function listProperties(query) {
  const { page, limit, skip } = buildPagination(query);
  const sort = buildSort(query);
  const filter = {
    ...buildSearch(query, SEARCHABLE_FIELDS),
    ...buildFilter(query, FILTERABLE_FIELDS),
    isActive: true,
  };

  const [items, total] = await Promise.all([
    Property.find(filter).sort(sort).skip(skip).limit(limit),
    Property.countDocuments(filter),
  ]);

  return { items, meta: buildMeta({ page, limit, total }) };
}

async function getPropertyBySlug(slug) {
  const property = await Property.findOneAndUpdate(
    { slug, isActive: true },
    { $inc: { viewCount: 1 } },
    { new: true }
  );
  if (!property) throw ApiError.notFound('Property not found');
  return property;
}

async function getPropertyById(id) {
  const property = await Property.findById(id);
  if (!property) throw ApiError.notFound('Property not found');
  return property;
}

/**
 * Merges uploaded file URLs (from req.files, already converted to public URLs
 * by the controller) into the payload before it's persisted.
 */
function applyMediaUrls(payload, mediaUrls = {}) {
  payload.media = payload.media || {};
  if (mediaUrls.mainImage) payload.media.mainImage = mediaUrls.mainImage;
  if (mediaUrls.gallery) payload.media.gallery = mediaUrls.gallery;
  if (mediaUrls.floorPlans) payload.media.floorPlans = mediaUrls.floorPlans;

  payload.documents = payload.documents || {};
  if (mediaUrls.brochure) payload.documents.brochure = mediaUrls.brochure;
  if (mediaUrls.floorPlanPdf) payload.documents.floorPlanPdf = mediaUrls.floorPlanPdf;

  return payload;
}

async function createProperty(data, mediaUrls) {
  const payload = applyMediaUrls({ ...data }, mediaUrls);
  payload.slug = buildSlug(data.title);

  const property = await Property.create(payload);
  return property;
}

async function updateProperty(id, data, mediaUrls) {
  const property = await Property.findById(id);
  if (!property) throw ApiError.notFound('Property not found');

  const payload = applyMediaUrls({ ...data }, mediaUrls);

  // Merge nested objects rather than overwrite, so partial updates (e.g. only
  // uploading a new gallery image) don't wipe out existing amenities/media.
  if (payload.amenities) property.amenities = { ...property.amenities.toObject(), ...payload.amenities };
  if (payload.media) property.media = { ...property.media.toObject(), ...payload.media };
  if (payload.documents) property.documents = { ...property.documents.toObject(), ...payload.documents };
  if (payload.googleMapCoordinates) {
    property.googleMapCoordinates = { ...property.googleMapCoordinates.toObject(), ...payload.googleMapCoordinates };
  }

  delete payload.amenities;
  delete payload.media;
  delete payload.documents;
  delete payload.googleMapCoordinates;

  if (payload.title && payload.title !== property.title) {
    payload.slug = buildSlug(payload.title);
  }

  Object.assign(property, payload);
  await property.save();
  return property;
}

async function deleteProperty(id) {
  const property = await Property.findById(id);
  if (!property) throw ApiError.notFound('Property not found');

  // Soft delete keeps lead history (which references properties) intact.
  property.isActive = false;
  await property.save();
}

async function getFeaturedProperties(limit = 6) {
  return Property.find({ isFeatured: true, isActive: true }).sort('-createdAt').limit(limit);
}

module.exports = {
  listProperties,
  getPropertyBySlug,
  getPropertyById,
  createProperty,
  updateProperty,
  deleteProperty,
  getFeaturedProperties,
};
