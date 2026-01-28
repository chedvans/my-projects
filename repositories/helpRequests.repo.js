// repositories\helpRequests.repo.js
const Repository = require('./repository.js');
const helpRequest = require('../models/HelpRequest.model.js');

class HelpRequestRepo extends Repository {
    constructor() {
        super(helpRequest);
    }
    // דריסת getAll כדי שידע לקבל פילטר
    async getAll(filter = {}) {
        // כאן מתבצעת הפנייה למסד הנתונים
        return await this.model.find(filter);
    }
}
module.exports = new HelpRequestRepo();