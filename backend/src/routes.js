const express = require('express');

const router = express.Router();

router.use('/auth', require('./modules/auth/route'));
router.use('/dashboard', require('./modules/dashboard/route'));
router.use('/properties', require('./modules/property/route'));
router.use('/leads', require('./modules/lead/route'));
router.use('/agents', require('./modules/agent/route'));
router.use('/testimonials', require('./modules/testimonial/route'));
router.use('/faqs', require('./modules/faq/route'));
router.use('/newsletter', require('./modules/newsletter/route'));
router.use('/settings', require('./modules/settings/route'));
router.use('/media', require('./modules/media/route'));

router.get('/health', (req, res) => {
  res.status(200).json({ success: true, statusCode: 200, message: 'API is healthy', data: { uptime: process.uptime() } });
});

module.exports = router;
