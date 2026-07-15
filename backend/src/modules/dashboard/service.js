const Property = require('../property/model');
const Lead = require('../lead/model');
const Agent = require('../agent/model');
const NewsletterSubscriber = require('../newsletter/model');

async function getStats() {
  const [
    totalProperties,
    featuredProperties,
    activeLeads,
    totalAgents,
    newsletterSubscribers,
    contactMessages,
  ] = await Promise.all([
    Property.countDocuments({ isActive: true }),
    Property.countDocuments({ isActive: true, isFeatured: true }),
    Lead.countDocuments({ status: { $in: ['New', 'Contacted', 'Qualified'] } }),
    Agent.countDocuments({ isActive: true }),
    NewsletterSubscriber.countDocuments({ isActive: true }),
    Lead.countDocuments({ source: 'Contact Form' }),
  ]);

  return {
    totalProperties,
    featuredProperties,
    activeLeads,
    totalAgents,
    newsletterSubscribers,
    contactMessages,
  };
}

async function getRecentLeads(limit = 5) {
  return Lead.find().populate('propertyInterest', 'title slug').sort('-createdAt').limit(limit);
}

/**
 * "Property Inquiries" are leads sourced specifically from a property detail
 * page form — i.e. leads that reference a property of interest.
 */
async function getRecentPropertyInquiries(limit = 5) {
  return Lead.find({ propertyInterest: { $ne: null } })
    .populate('propertyInterest', 'title slug')
    .sort('-createdAt')
    .limit(limit);
}

async function getOverview() {
  const [stats, recentLeads, recentInquiries] = await Promise.all([
    getStats(),
    getRecentLeads(5),
    getRecentPropertyInquiries(5),
  ]);

  return { stats, recentLeads, recentInquiries };
}

module.exports = { getStats, getRecentLeads, getRecentPropertyInquiries, getOverview };
