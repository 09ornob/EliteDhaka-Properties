const express = require('express');
const controller = require('./controller');
const validate = require('../../shared/middlewares/validate.middleware');
const { protect } = require('../../shared/middlewares/auth.middleware');
const { imageUpload } = require('../../shared/middlewares/upload.middleware');
const { updateSettingsSchema } = require('./validation');

const router = express.Router();
const uploadLogo = imageUpload('media').single('logo');

router.get('/', controller.get);
router.put('/', protect, uploadLogo, validate(updateSettingsSchema), controller.update);

module.exports = router;
