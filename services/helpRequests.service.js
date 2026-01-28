// services\helpRequests.service.js
const Service = require('./service');
const helpRequestRepo = require('../repositories/helpRequests.repo');

class HelpRequestService extends Service {
    constructor() {
        super(helpRequestRepo);
    }

   async getAll(query) {
    try {
        let filter = {};
        
        if (query['location.code']) {
            filter["location.code"] = parseInt(query['location.code']);
        }
        
        if (query['status.code']) {
            filter["status.code"] = parseInt(query['status.code']);
        }
        
        if (query['priority.code']) {
            filter["priority.code"] = parseInt(query['priority.code']);
        }
        
        console.log('Filter applied:', filter);
        
        const data = await this.repo.getAll(filter);
        
        
        return data;
        
    } catch (error) {
        console.error("Service Error:", error);
        throw error; 
    }
}
}

module.exports = new HelpRequestService();