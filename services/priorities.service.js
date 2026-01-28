// services\priorities.service.js
const Service = require('./service');
const priorityRepo = require('../repositories/priorities.repo');

class PriorityService extends Service{
     constructor() {
            super(priorityRepo);
        }
}
module.exports = new PriorityService();