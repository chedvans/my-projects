// routers/status.router.js
const express = require('express');
const router = express.Router();
const statusController = require('../controllers/status.controller');

router.get('/', statusController.getAll);
router.get('/:id', statusController.get);
router.post('/', statusController.insert);
router.put('/:id', statusController.update);
router.delete('/:id', statusController.delete);

module.exports = router;