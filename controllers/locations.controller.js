// controllers\locations.controller.js
const Controller = require('./controller');
const locationsService = require('../services/locations.service');

class LocationsController extends Controller {
    constructor() {
        super(locationsService); 
    }
}

module.exports = new LocationsController();