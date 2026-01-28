// routers/specialties.router.js
const express = require('express');
const router = express.Router();
const specialtiesController = require('../controllers/specialties.controller');

router.get('/', specialtiesController.getAll);
router.get('/:id', specialtiesController.get);
router.post('/', specialtiesController.insert);
router.put('/:id', specialtiesController.update);
router.delete('/:id', specialtiesController.delete);

module.exports = router;