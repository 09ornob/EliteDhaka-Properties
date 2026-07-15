const catchAsync = require('../../shared/utils/catchAsync');
const ApiResponse = require('../../shared/utils/ApiResponse');
const newsletterService = require('./service');

const subscribe = catchAsync(async (req, res) => {
  const subscriber = await newsletterService.subscribe(req.body.email);
  new ApiResponse(201, subscriber, 'Subscribed successfully').send(res);
});

const list = catchAsync(async (req, res) => {
  const { items, meta } = await newsletterService.listSubscribers(req.query);
  new ApiResponse(200, items, 'Subscribers fetched', meta).send(res);
});

const remove = catchAsync(async (req, res) => {
  await newsletterService.deleteSubscriber(req.params.id);
  new ApiResponse(200, null, 'Subscriber removed').send(res);
});

const exportCsv = catchAsync(async (req, res) => {
  const csv = await newsletterService.exportSubscribersCsv();
  res.setHeader('Content-Type', 'text/csv');
  res.setHeader('Content-Disposition', 'attachment; filename="newsletter-subscribers.csv"');
  res.status(200).send(csv);
});

module.exports = { subscribe, list, remove, exportCsv };
