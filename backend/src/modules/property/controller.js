const catchAsync = require('../../shared/utils/catchAsync');
const ApiResponse = require('../../shared/utils/ApiResponse');
const propertyService = require('./service');
const { extractMediaUrls } = require('./upload');

const list = catchAsync(async (req, res) => {
  const { items, meta } = await propertyService.listProperties(req.query);
  new ApiResponse(200, items, 'Properties fetched', meta).send(res);
});

const featured = catchAsync(async (req, res) => {
  const limit = Number(req.query.limit) || 6;
  const items = await propertyService.getFeaturedProperties(limit);
  new ApiResponse(200, items, 'Featured properties fetched').send(res);
});

const getBySlug = catchAsync(async (req, res) => {
  const property = await propertyService.getPropertyBySlug(req.params.slug);
  new ApiResponse(200, property, 'Property fetched').send(res);
});

const getById = catchAsync(async (req, res) => {
  const property = await propertyService.getPropertyById(req.params.id);
  new ApiResponse(200, property, 'Property fetched').send(res);
});

const create = catchAsync(async (req, res) => {
  const mediaUrls = extractMediaUrls(req.files);
  const property = await propertyService.createProperty(req.body, mediaUrls);
  new ApiResponse(201, property, 'Property created successfully').send(res);
});

const update = catchAsync(async (req, res) => {
  const mediaUrls = extractMediaUrls(req.files);
  const property = await propertyService.updateProperty(req.params.id, req.body, mediaUrls);
  new ApiResponse(200, property, 'Property updated successfully').send(res);
});

const remove = catchAsync(async (req, res) => {
  await propertyService.deleteProperty(req.params.id);
  new ApiResponse(200, null, 'Property deleted successfully').send(res);
});

module.exports = { list, featured, getBySlug, getById, create, update, remove };
