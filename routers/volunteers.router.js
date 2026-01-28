// routers/volunteers.router.js
const express = require('express');
const router = express.Router();
const volunteerController = require('../controllers/volunteers.controller');

// שיוך מתנדב לבקשה – חייב להיות לפני /:id
router.put('/assign', volunteerController.assignToRequest);

router.get('/', volunteerController.getAll);
router.get('/:id', volunteerController.get);
router.post('/', volunteerController.insert);
router.put('/:id', volunteerController.update);
router.delete('/:id', volunteerController.delete);

module.exports = router;