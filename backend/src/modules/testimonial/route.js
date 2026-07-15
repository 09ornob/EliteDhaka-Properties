const express = require('express');
const controller = require('./controller');
const validate = require('../../shared/middlewares/validate.middleware');
const { protect } = require('../../shared/middlewares/auth.middleware');
const { imageUpload } = require('../../shared/middlewares/upload.middleware');
const { createTestimonialSchema, updateTestimonialSchema } = require('./validation');

const router = express.Router();
const uploadPhoto = imageUpload('testimonials').single('photo');

router.get('/', controller.list);
router.get('/:id', controller.getById);

router.post('/', protect, uploadPhoto, validate(createTestimonialSchema), controller.create);
router.put('/:id', protect, uploadPhoto, validate(updateTestimonialSchema), controller.update);
router.delete('/:id', protect, controller.remove);

module.exports = router;
