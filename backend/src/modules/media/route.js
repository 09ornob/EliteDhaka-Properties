const express = require('express');
const controller = require('./controller');
const validate = require('../../shared/middlewares/validate.middleware');
const { protect } = require('../../shared/middlewares/auth.middleware');
const { mediaUpload } = require('../../shared/middlewares/upload.middleware');
const { renameSchema } = require('./validation');

const router = express.Router();
const uploadSingle = mediaUpload('media').single('file');

router.use(protect); // entire media library is admin-only

router.get('/', controller.list);
router.get('/folders', controller.folders);
router.post('/upload', uploadSingle, controller.upload);
router.patch('/:id/rename', validate(renameSchema), controller.rename);
router.patch('/:id/move', controller.move);
router.delete('/:id', controller.remove);

module.exports = router;
