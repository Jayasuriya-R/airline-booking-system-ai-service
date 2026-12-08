const express = require('express');

const { InfoController } = require('../../controllers');
const exampleRoutes = require('./example-routes');
const documentRoutes = require('./document-routes');
const router = express.Router();

router.get('/info', InfoController.info);
router.use('/examples', exampleRoutes);
router.use('/documents', documentRoutes);

module.exports = router;
