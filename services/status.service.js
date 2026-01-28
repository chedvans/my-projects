// services\status.service.js
const Service = require('./service');
const statusRepo = require('../repositories/status.repo');

class StatusService extends Service {
    constructor() {
        super(statusRepo);
    }
}

module.exports = new StatusService();