// repositories\locations.repo.js
const Repository = require('./repository.js');
const locationRequest = require('../models/Location.model.js');

class LocationRepo extends Repository {
    constructor() {
        super(locationRequest);
    }
}
module.exports = new LocationRepo();
