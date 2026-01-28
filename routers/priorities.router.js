// routers/priorities.router.js
const express = require('express');
const router = express.Router();
const prioritiesController = require('../controllers/priorities.controller');

router.get('/', prioritiesController.getAll);
router.get('/:id', prioritiesController.get);
router.post('/', prioritiesController.insert);
router.put('/:id', prioritiesController.update);
router.delete('/:id', prioritiesController.delete);

module.exports = router;