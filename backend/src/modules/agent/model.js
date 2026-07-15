const mongoose = require('mongoose');

const agentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    photo: { type: String, default: null },
    position: { type: String, trim: true },
    bio: { type: String, trim: true },
    experience: { type: String, trim: true }, // e.g. "5 years"
    phone: { type: String, required: true, trim: true },
    email: { type: String, trim: true, lowercase: true },
    whatsapp: { type: String, trim: true },
    socialLinks: {
      facebook: { type: String, trim: true },
      instagram: { type: String, trim: true },
      linkedin: { type: String, trim: true },
      twitter: { type: String, trim: true },
    },
    specialization: [{ type: String, trim: true }],
    displayOrder: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

agentSchema.index({ displayOrder: 1 });

module.exports = mongoose.model('Agent', agentSchema);
