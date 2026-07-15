const multer = require('multer');
const path = require('path');
const crypto = require('crypto');
const config = require('../../shared/config/env');
const { UPLOADS_ROOT, ensureDir, toPublicUrl } = require('../../shared/middlewares/upload.middleware');

const PROPERTY_FOLDER = path.join(UPLOADS_ROOT, 'properties');
ensureDir(PROPERTY_FOLDER);

const IMAGE_FIELDS = ['mainImage', 'gallery', 'floorPlans'];
const DOCUMENT_FIELDS = ['brochure', 'floorPlanPdf'];

const IMAGE_MIME_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
const DOCUMENT_MIME_TYPES = ['application/pdf'];

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, PROPERTY_FOLDER),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    cb(null, `${Date.now()}-${crypto.randomBytes(8).toString('hex')}${ext}`);
  },
});

const fileFilter = (req, file, cb) => {
  if (IMAGE_FIELDS.includes(file.fieldname)) {
    if (!IMAGE_MIME_TYPES.includes(file.mimetype)) {
      return cb(new multer.MulterError('LIMIT_UNEXPECTED_FILE', `${file.fieldname} must be an image`));
    }
    return cb(null, true);
  }
  if (DOCUMENT_FIELDS.includes(file.fieldname)) {
    if (!DOCUMENT_MIME_TYPES.includes(file.mimetype)) {
      return cb(new multer.MulterError('LIMIT_UNEXPECTED_FILE', `${file.fieldname} must be a PDF`));
    }
    return cb(null, true);
  }
  cb(new multer.MulterError('LIMIT_UNEXPECTED_FILE', `Unexpected field: ${file.fieldname}`));
};

const propertyUpload = multer({
  storage,
  fileFilter,
  limits: { fileSize: Math.max(config.upload.maxImageSizeMb, config.upload.maxDocumentSizeMb) * 1024 * 1024 },
}).fields([
  { name: 'mainImage', maxCount: 1 },
  { name: 'gallery', maxCount: 15 },
  { name: 'floorPlans', maxCount: 10 },
  { name: 'brochure', maxCount: 1 },
  { name: 'floorPlanPdf', maxCount: 1 },
]);

/**
 * Converts req.files (from the .fields() config above) into a flat map of
 * public URLs the service layer can merge into the Property document.
 */
function extractMediaUrls(files = {}) {
  const urls = {};
  if (files.mainImage?.[0]) urls.mainImage = toPublicUrl(files.mainImage[0].path);
  if (files.gallery?.length) urls.gallery = files.gallery.map((f) => toPublicUrl(f.path));
  if (files.floorPlans?.length) urls.floorPlans = files.floorPlans.map((f) => toPublicUrl(f.path));
  if (files.brochure?.[0]) urls.brochure = toPublicUrl(files.brochure[0].path);
  if (files.floorPlanPdf?.[0]) urls.floorPlanPdf = toPublicUrl(files.floorPlanPdf[0].path);
  return urls;
}

module.exports = { propertyUpload, extractMediaUrls };
