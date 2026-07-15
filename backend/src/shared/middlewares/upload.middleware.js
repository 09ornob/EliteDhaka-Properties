const multer = require('multer');
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');
const config = require('../config/env');

const UPLOADS_ROOT = path.join(__dirname, '..', 'uploads');

const IMAGE_MIME_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
const DOCUMENT_MIME_TYPES = ['application/pdf'];
const VIDEO_MIME_TYPES = ['video/mp4', 'video/webm', 'video/quicktime'];

function ensureDir(dir) {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

function safeFilename(originalname) {
  const ext = path.extname(originalname).toLowerCase();
  const random = crypto.randomBytes(8).toString('hex');
  return `${Date.now()}-${random}${ext}`;
}

/**
 * Builds a Multer instance scoped to a given upload subfolder and set of
 * accepted mimetypes. Used by every module that handles file uploads
 * (property media/documents, agent/testimonial photos, media library).
 */
function buildUploader({ folder, allowedMimeTypes, maxSizeMb }) {
  const destination = path.join(UPLOADS_ROOT, folder);
  ensureDir(destination);

  const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, destination),
    filename: (req, file, cb) => cb(null, safeFilename(file.originalname)),
  });

  const fileFilter = (req, file, cb) => {
    if (!allowedMimeTypes.includes(file.mimetype)) {
      return cb(new multer.MulterError('LIMIT_UNEXPECTED_FILE', `Unsupported file type: ${file.mimetype}`));
    }
    cb(null, true);
  };

  return multer({
    storage,
    fileFilter,
    limits: { fileSize: maxSizeMb * 1024 * 1024 },
  });
}

const imageUpload = (folder) =>
  buildUploader({ folder, allowedMimeTypes: IMAGE_MIME_TYPES, maxSizeMb: config.upload.maxImageSizeMb });

const documentUpload = (folder) =>
  buildUploader({ folder, allowedMimeTypes: DOCUMENT_MIME_TYPES, maxSizeMb: config.upload.maxDocumentSizeMb });

const mediaUpload = (folder) =>
  buildUploader({
    folder,
    allowedMimeTypes: [...IMAGE_MIME_TYPES, ...DOCUMENT_MIME_TYPES, ...VIDEO_MIME_TYPES],
    maxSizeMb: config.upload.maxDocumentSizeMb,
  });

/**
 * Converts a saved file's absolute path into a public URL the frontend can use.
 */
function toPublicUrl(absolutePath) {
  const relative = path.relative(UPLOADS_ROOT, absolutePath).split(path.sep).join('/');
  return `${config.baseUrl}/uploads/${relative}`;
}

module.exports = { imageUpload, documentUpload, mediaUpload, toPublicUrl, UPLOADS_ROOT, ensureDir };
