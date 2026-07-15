const slugifyLib = require('slugify');

/**
 * Builds a URL-safe slug from a title, appending a short random suffix
 * to avoid collisions without an extra DB round-trip in the common case.
 */
function buildSlug(title) {
  const base = slugifyLib(title, { lower: true, strict: true, trim: true });
  const suffix = Math.random().toString(36).slice(2, 7);
  return `${base}-${suffix}`;
}

module.exports = { buildSlug, slugifyLib };
