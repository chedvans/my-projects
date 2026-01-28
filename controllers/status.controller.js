// controllers/status.controller.js
const Controller = require('./controller');
const statusService = require('../services/status.service');

class StatusController extends Controller {
    constructor() {
        super(statusService); 
    }
}

module.exports = new StatusController();