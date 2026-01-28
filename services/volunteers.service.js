// services\volunteers.service.js
const Service = require('./service');
const volunteerRepo = require('../repositories/volunteers.repo');
// ייבוא הרפוזיטורי של הבקשות כדי שנוכל לעדכן אותן
const helpRequestRepo = require('../repositories/helpRequests.repo');

class VolunteerService extends Service {
    constructor() {
        super(volunteerRepo);
    }

    /**
     * פונקציה לשיוך מתנדב לבקשה ושינוי סטטוס ל"בטיפול"
     */
    async assignToRequest(volunteerCode, requestId) {
        // 1. אימות המתנדב באמצעות הקוד האישי
        const volunteer = await this.repo.getByPersonalCode(volunteerCode);
        
        if (!volunteer) {
            const error = new Error("מתנדב לא נמצא במערכת - יש לבדוק את הקוד האישי");
            error.statusCode = 404;
            throw error;
        }

        // 2. הכנת הנתונים לעדכון לפי המבנה המקונן של הבקשה שלך
        const updateData = {
            volunteerId: volunteer._id, 
            status: {
                code: 2,        // הקוד הקצר לסטטוס "בטיפול"
                name: "בטיפול"  
            }
        };

        // 3. עדכון בקשת העזרה ברפוזיטורי שלה
        const updatedRequest = await helpRequestRepo.update(requestId, updateData);
        
        if (!updatedRequest) {
            const error = new Error("בקשת העזרה לא נמצאה");
            error.statusCode = 404;
            throw error;
        }

        // החזרת האובייקט המעודכן לקונטרולר
        return updatedRequest;
    }
}

module.exports = new VolunteerService();