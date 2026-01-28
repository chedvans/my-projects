// repositories\specialties.repo.js
const Repository = require('./repository.js');
const specialtyRequest = require('../models/Specialty.model.js');

class SpecialtyRepo extends Repository {
    constructor() {
        super(specialtyRequest);
    }
}
module.exports = new SpecialtyRepo();