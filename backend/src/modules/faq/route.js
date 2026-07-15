const express = require('express');
const controller = require('./controller');
const validate = require('../../shared/middlewares/validate.middleware');
const { protect } = require('../../shared/middlewares/auth.middleware');
const { createFaqSchema, updateFaqSchema } = require('./validation');

const router = express.Router();

router.get('/', controller.list);
router.get('/:id', controller.getById);

router.post('/', protect, validate(createFaqSchema), controller.create);
router.put('/:id', protect, validate(updateFaqSchema), controller.update);
router.delete('/:id', protect, controller.remove);

module.exports = router;
