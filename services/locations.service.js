// services\locations.service.js
const Service = require('./service');
const locationRepo = require('../repositories/locations.repo');

class LocationService extends Service{
     constructor() {
            super(locationRepo);
        }
}
module.exports = new LocationService();