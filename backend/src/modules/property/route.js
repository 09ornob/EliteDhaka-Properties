const express = require('express');
const controller = require('./controller');
const validate = require('../../shared/middlewares/validate.middleware');
const { protect } = require('../../shared/middlewares/auth.middleware');
const { propertyUpload } = require('./upload');
const { createPropertySchema, updatePropertySchema, listPropertyQuerySchema } = require('./validation');

const router = express.Router();

// Public
router.get('/', validate(listPropertyQuerySchema), controller.list);
router.get('/featured', controller.featured);
router.get('/slug/:slug', controller.getBySlug);

// Protected (admin)
router.get('/:id', protect, controller.getById);
router.post('/', protect, propertyUpload, validate(createPropertySchema), controller.create);
router.put('/:id', protect, propertyUpload, validate(updatePropertySchema), controller.update);
router.delete('/:id', protect, controller.remove);

module.exports = router;
