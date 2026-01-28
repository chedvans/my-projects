// repositories\priorities.repo.js
const Repository = require('./repository.js');
const priorityRequest = require('../models/Priority.model.js');

class PriorityRepo extends Repository {
    constructor() {
        super(priorityRequest);
    }
}
module.exports = new PriorityRepo();