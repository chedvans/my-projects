// repositories/volunteers.repo.js
const Repository = require('./repository'); // ייבוא מחלקת הבסיס
const Volunteer = require('../models/Volunteer.model'); // ייבוא המודל של המתנדב

class VolunteerRepo extends Repository {
    constructor() {
        // קריאה ל-super והעברת המודל של המתנדב למחלקת האם
        super(Volunteer);
    }
   // פונקציה ייעודית למציאת מתנדב לפי הקוד האישי שלו
    async getByPersonalCode(code) {
        return await this.model.findOne({ personalCode: code });
    }
}

module.exports = new VolunteerRepo();