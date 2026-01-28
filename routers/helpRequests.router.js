// routers\helpRequests.router.js
const express = require('express');
const router = express.Router();
const helpRequestController = require('../controllers/helpRequests.controller');

router.get('/', helpRequestController.getAll);
router.get('/:id', helpRequestController.get);
router.post('/', helpRequestController.insert);
router.put('/:id', helpRequestController.update);
router.delete('/:id', helpRequestController.delete);


module.exports = router;