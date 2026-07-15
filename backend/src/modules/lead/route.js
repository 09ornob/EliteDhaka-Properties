const express = require('express');
const controller = require('./controller');
const validate = require('../../shared/middlewares/validate.middleware');
const { protect } = require('../../shared/middlewares/auth.middleware');
const { createLeadSchema, updateStatusSchema, listLeadQuerySchema } = require('./validation');

const router = express.Router();

// Public — frontend contact/property/consultation forms submit here
router.post('/', validate(createLeadSchema), controller.create);

// Protected (admin)
router.get('/', protect, validate(listLeadQuerySchema), controller.list);
router.get('/:id', protect, controller.getById);
router.patch('/:id/status', protect, validate(updateStatusSchema), controller.updateStatus);
router.delete('/:id', protect, controller.remove);

module.exports = router;
