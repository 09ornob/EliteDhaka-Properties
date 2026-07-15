const fs = require('fs/promises');
const path = require('path');
const Media = require('./model');
const ApiError = require('../../shared/utils/ApiError');
const { compressImage } = require('../../shared/utils/imageProcessor');
const { toPublicUrl } = require('../../shared/middlewares/upload.middleware');
const { buildPagination, buildMeta } = require('../../shared/utils/queryBuilder');

async function uploadFile(file, folder = 'general') {
  await compressImage(file.path); // no-op for non-image files

  const media = await Media.create({
    fileName: file.originalname,
    storedName: file.filename,
    folder,
    mimeType: file.mimetype,
    size: file.size,
    url: toPublicUrl(file.path),
    path: file.path,
  });

  return media;
}

async function listMedia(query) {
  const { page, limit, skip } = buildPagination(query);
  const filter = {};
  if (query.folder) filter.folder = query.folder;
  if (query.search) filter.fileName = new RegExp(query.search.trim(), 'i');

  const [items, total] = await Promise.all([
    Media.find(filter).sort('-createdAt').skip(skip).limit(limit),
    Media.countDocuments(filter),
  ]);

  return { items, meta: buildMeta({ page, limit, total }) };
}

async function listFolders() {
  return Media.distinct('folder');
}

async function renameMedia(id, fileName) {
  const media = await Media.findByIdAndUpdate(id, { fileName }, { new: true });
  if (!media) throw ApiError.notFound('Media file not found');
  return media;
}

async function moveMedia(id, folder) {
  const media = await Media.findByIdAndUpdate(id, { folder }, { new: true });
  if (!media) throw ApiError.notFound('Media file not found');
  return media;
}

async function deleteMedia(id) {
  const media = await Media.findById(id).select('+path');
  if (!media) throw ApiError.notFound('Media file not found');

  await fs.unlink(media.path).catch(() => {
    // file may already be gone from disk — DB record removal should still proceed
  });
  await media.deleteOne();
}

module.exports = { uploadFile, listMedia, listFolders, renameMedia, moveMedia, deleteMedia };
