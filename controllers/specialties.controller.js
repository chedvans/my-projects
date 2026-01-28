// controllers/specialties.controller.js
const Controller = require('./controller');
const specialtiesService = require('../services/specialties.service');

class SpecialtiesController extends Controller {
    constructor() {
        super(specialtiesService); 
    }
}

module.exports = new SpecialtiesController();