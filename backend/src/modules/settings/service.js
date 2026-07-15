const SiteSettings = require('./model');

const SINGLETON_KEY = 'site_settings';

async function getSettings() {
  let settings = await SiteSettings.findOne({ key: SINGLETON_KEY });
  if (!settings) {
    settings = await SiteSettings.create({ key: SINGLETON_KEY });
  }
  return settings;
}

async function updateSettings(data, logoUrl) {
  const settings = await getSettings();

  if (data.socialLinks) {
    settings.socialLinks = { ...settings.socialLinks.toObject(), ...data.socialLinks };
    delete data.socialLinks;
  }

  Object.assign(settings, data);
  if (logoUrl) settings.logo = logoUrl;

  await settings.save();
  return settings;
}

module.exports = { getSettings, updateSettings };
