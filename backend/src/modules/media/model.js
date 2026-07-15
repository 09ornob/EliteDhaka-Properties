const mongoose = require('mongoose');

/**
 * Tracks every file uploaded through the Media Library so the admin can
 * browse, search, rename, and organize files by folder — independent of
 * which specific Property/Agent/Testimonial record (if any) references them.
 */
const mediaSchema = new mongoose.Schema(
  {
    fileName: { type: String, required: true, trim: true }, // display name, renameable
    storedName: { type: String, required: true }, // actual filename on disk
    folder: { type: String, default: 'general', trim: true, index: true },
    mimeType: { type: String, required: true },
    size: { type: Number, required: true }, // bytes
    url: { type: String, required: true },
    path: { type: String, required: true, select: false }, // absolute disk path, internal use only
  },
  { timestamps: true }
);

mediaSchema.index({ fileName: 'text' });

module.exports = mongoose.model('Media', mediaSchema);
