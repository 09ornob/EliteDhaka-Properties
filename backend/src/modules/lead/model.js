const mongoose = require('mongoose');

const SOURCES = ['Contact Form', 'Property Form', 'Consultation Form'];
const STATUSES = ['New', 'Contacted', 'Qualified', 'Closed'];

const leadSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    email: { type: String, trim: true, lowercase: true },
    budget: { type: String, trim: true }, // free text, e.g. "50-70 Lakh" — agency-defined ranges
    propertyInterest: { type: mongoose.Schema.Types.ObjectId, ref: 'Property', default: null },
    message: { type: String, trim: true },
    source: { type: String, enum: SOURCES, default: 'Contact Form' },
    status: { type: String, enum: STATUSES, default: 'New' },
  },
  { timestamps: true }
);

leadSchema.index({ status: 1, createdAt: -1 });
leadSchema.statics.SOURCES = SOURCES;
leadSchema.statics.STATUSES = STATUSES;

module.exports = mongoose.model('Lead', leadSchema);
