const mongoose = require('mongoose');

/**
 * Site settings is a singleton — exactly one document ever exists, identified
 * by a fixed key so getSettings()/updateSettings() never have to guess an id.
 */
const settingsSchema = new mongoose.Schema(
  {
    key: { type: String, default: 'site_settings', unique: true },
    companyName: { type: String, default: '' },
    logo: { type: String, default: null },
    phone: { type: String, default: '' },
    email: { type: String, default: '' },
    address: { type: String, default: '' },
    businessHours: { type: String, default: '' },
    socialLinks: {
      facebook: { type: String, default: '' },
      instagram: { type: String, default: '' },
      linkedin: { type: String, default: '' },
      whatsapp: { type: String, default: '' },
    },
    googleMapsEmbed: { type: String, default: '' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('SiteSettings', settingsSchema);
