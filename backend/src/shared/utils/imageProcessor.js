const sharp = require('sharp');
const path = require('path');
const fs = require('fs/promises');

/**
 * Compresses/resizes an uploaded image in place to keep the media library
 * lightweight, per the "Image Compression" requirement of the Media Library.
 * Non-image files (PDFs etc.) are passed through untouched.
 */
async function compressImage(filePath, { maxWidth = 1920, quality = 80 } = {}) {
  const ext = path.extname(filePath).toLowerCase();
  if (!['.jpg', '.jpeg', '.png', '.webp'].includes(ext)) return filePath;

  const tmpPath = `${filePath}.tmp`;
  const pipeline = sharp(filePath).resize({ width: maxWidth, withoutEnlargement: true });

  if (ext === '.png') {
    pipeline.png({ quality, compressionLevel: 8 });
  } else if (ext === '.webp') {
    pipeline.webp({ quality });
  } else {
    pipeline.jpeg({ quality, mozjpeg: true });
  }

  await pipeline.toFile(tmpPath);
  await fs.rename(tmpPath, filePath);
  return filePath;
}

module.exports = { compressImage };
