const catchAsync = require('../../shared/utils/catchAsync');
const ApiResponse = require('../../shared/utils/ApiResponse');
const ApiError = require('../../shared/utils/ApiError');
const mediaService = require('./service');

const upload = catchAsync(async (req, res) => {
  if (!req.file) throw ApiError.badRequest('No file uploaded');
  const media = await mediaService.uploadFile(req.file, req.body.folder);
  new ApiResponse(201, media, 'File uploaded successfully').send(res);
});

const list = catchAsync(async (req, res) => {
  const { items, meta } = await mediaService.listMedia(req.query);
  new ApiResponse(200, items, 'Media fetched', meta).send(res);
});

const folders = catchAsync(async (req, res) => {
  const list = await mediaService.listFolders();
  new ApiResponse(200, list, 'Folders fetched').send(res);
});

const rename = catchAsync(async (req, res) => {
  const media = await mediaService.renameMedia(req.params.id, req.body.fileName);
  new ApiResponse(200, media, 'File renamed successfully').send(res);
});

const move = catchAsync(async (req, res) => {
  const media = await mediaService.moveMedia(req.params.id, req.body.folder);
  new ApiResponse(200, media, 'File moved successfully').send(res);
});

const remove = catchAsync(async (req, res) => {
  await mediaService.deleteMedia(req.params.id);
  new ApiResponse(200, null, 'File deleted successfully').send(res);
});

module.exports = { upload, list, folders, rename, move, remove };
