const NewsletterSubscriber = require('./model');
const ApiError = require('../../shared/utils/ApiError');
const { buildPagination, buildSort, buildSearch, buildMeta } = require('../../shared/utils/queryBuilder');

async function subscribe(email) {
  const existing = await NewsletterSubscriber.findOne({ email });
  if (existing) {
    if (existing.isActive) throw ApiError.conflict('This email is already subscribed');
    existing.isActive = true;
    await existing.save();
    return existing;
  }
  return NewsletterSubscriber.create({ email });
}

async function listSubscribers(query) {
  const { page, limit, skip } = buildPagination(query);
  const sort = buildSort(query);
  const filter = buildSearch(query, ['email']);

  const [items, total] = await Promise.all([
    NewsletterSubscriber.find(filter).sort(sort).skip(skip).limit(limit),
    NewsletterSubscriber.countDocuments(filter),
  ]);

  return { items, meta: buildMeta({ page, limit, total }) };
}

async function deleteSubscriber(id) {
  const subscriber = await NewsletterSubscriber.findByIdAndDelete(id);
  if (!subscriber) throw ApiError.notFound('Subscriber not found');
}

/**
 * Builds CSV text for all subscribers. Kept dependency-free (no csv library)
 * since the shape is trivial: two columns, simple escaping.
 */
async function exportSubscribersCsv() {
  const subscribers = await NewsletterSubscriber.find().sort('-createdAt');
  const escape = (val) => `"${String(val).replace(/"/g, '""')}"`;

  const rows = [
    ['Email', 'Subscribed At', 'Active'].map(escape).join(','),
    ...subscribers.map((s) =>
      [s.email, s.createdAt.toISOString(), s.isActive ? 'Yes' : 'No'].map(escape).join(',')
    ),
  ];

  return rows.join('\n');
}

module.exports = { subscribe, listSubscribers, deleteSubscriber, exportSubscribersCsv };
