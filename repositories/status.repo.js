// repositories\status.repo.js
const Repository = require('./repository.js');
const statusRequest = require('../models/Status.model.js');

class StatusRepo extends Repository {
    constructor() {
        super(statusRequest);
    }
}
module.exports = new StatusRepo();
