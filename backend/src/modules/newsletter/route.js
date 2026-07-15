const express = require('express');
const controller = require('./controller');
const validate = require('../../shared/middlewares/validate.middleware');
const { protect } = require('../../shared/middlewares/auth.middleware');
const { subscribeSchema, listQuerySchema } = require('./validation');

const router = express.Router();

router.post('/subscribe', validate(subscribeSchema), controller.subscribe);

router.get('/', protect, validate(listQuerySchema), controller.list);
router.get('/export', protect, controller.exportCsv);
router.delete('/:id', protect, controller.remove);

module.exports = router;
