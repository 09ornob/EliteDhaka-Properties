/**
 * Translates a parsed Express query object into Mongoose pagination/sort/filter
 * options. Kept generic so every module (property, lead, agent, ...) shares the
 * same predictable API surface: ?page=&limit=&sort=&search=&<field>=
 */
const RESERVED_PARAMS = ['page', 'limit', 'sort', 'search', 'fields'];

function buildPagination(query) {
  const page = Math.max(parseInt(query.page, 10) || 1, 1);
  const limit = Math.min(Math.max(parseInt(query.limit, 10) || 10, 1), 100);
  const skip = (page - 1) * limit;
  return { page, limit, skip };
}

function buildSort(query, defaultSort = '-createdAt') {
  const sortParam = query.sort || defaultSort;
  // supports comma-separated fields, "-field" for descending
  return sortParam.split(',').join(' ');
}

/**
 * Builds a case-insensitive $or regex filter across the given searchable fields.
 */
function buildSearch(query, searchableFields = []) {
  if (!query.search || searchableFields.length === 0) return {};
  const regex = new RegExp(query.search.trim(), 'i');
  return { $or: searchableFields.map((field) => ({ [field]: regex })) };
}

/**
 * Builds an exact-match filter from any non-reserved query params, so callers
 * can filter with e.g. ?propertyType=Apartment&city=Dhaka without extra wiring.
 */
function buildFilter(query, allowedFields = []) {
  const filter = {};
  Object.keys(query).forEach((key) => {
    if (RESERVED_PARAMS.includes(key)) return;
    if (allowedFields.length > 0 && !allowedFields.includes(key)) return;
    if (query[key] === undefined || query[key] === '') return;

    // support boolean-like filters (isFeatured=true)
    if (query[key] === 'true' || query[key] === 'false') {
      filter[key] = query[key] === 'true';
    } else if (key.endsWith('Min') || key.endsWith('Max')) {
      const field = key.replace(/Min$|Max$/, '');
      filter[field] = filter[field] || {};
      filter[field][key.endsWith('Min') ? '$gte' : '$lte'] = Number(query[key]);
    } else {
      filter[key] = query[key];
    }
  });
  return filter;
}

function buildMeta({ page, limit, total }) {
  return {
    page,
    limit,
    total,
    totalPages: Math.max(Math.ceil(total / limit), 1),
    hasNextPage: page * limit < total,
    hasPrevPage: page > 1,
  };
}

module.exports = { buildPagination, buildSort, buildSearch, buildFilter, buildMeta };
