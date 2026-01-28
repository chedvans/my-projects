// routers/locations.router.js
const express = require('express');
const router = express.Router();
const locationsController = require('../controllers/locations.controller');

router.get('/', locationsController.getAll);
router.get('/:id', locationsController.get);
router.post('/', locationsController.insert);
router.put('/:id', locationsController.update);
router.delete('/:id', locationsController.delete);

module.exports = router;