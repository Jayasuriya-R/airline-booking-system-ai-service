const express = require('express');
const upload = require('../../utils/file-storage');

const {
  uploadDocument
} = require('../../controllers/document-controller');

const router = express.Router();

router.post(
  '/upload',
  upload.single('document'),
  uploadDocument
);

module.exports = router;