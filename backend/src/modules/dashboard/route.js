const express = require('express');
const controller = require('./controller');
const { protect } = require('../../shared/middlewares/auth.middleware');

const router = express.Router();

router.use(protect); // dashboard is entirely admin-only

router.get('/', controller.overview);
router.get('/stats', controller.stats);
router.get('/recent-leads', controller.recentLeads);
router.get('/recent-inquiries', controller.recentInquiries);

module.exports = router;
