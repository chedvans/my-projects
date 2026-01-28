// services\specialties.service.js
const Service = require('./service');
const specialtiesRepo = require('../repositories/specialties.repo'); 

class SpecialtiesService extends Service { 
    constructor() {
        super(specialtiesRepo);
    }
}

module.exports = new SpecialtiesService(); 