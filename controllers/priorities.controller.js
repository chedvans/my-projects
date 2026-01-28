// controllers/priorities.controller.js
const Controller = require('./controller');
const prioritiesService = require('../services/priorities.service');

class PrioritiesController extends Controller {
    constructor() {
        super(prioritiesService); 
    }
}

module.exports = new PrioritiesController();