// controllers\volunteers.controller.js
const Controller = require('./controller'); 
const VolunteerService = require('../services/volunteers.service');

class VolunteerController extends Controller {
    constructor() {
        super(VolunteerService); 
    }

    /**
     * פונקציה לשיוך מתנדב לבקשה
     * מופעלת כאשר מתנדב לוחץ על כפתור "אני מתנדב" ומזין קוד אישי
     */
    assignToRequest = async (req, res, next) => {
    try {
        // 1. שליפת הנתונים מהגוף של הבקשה
        const { volunteerCode, requestId } = req.body;

        // בדיקה בסיסית שהנתונים נשלחו
        if (!volunteerCode || !requestId) {
            const error = new Error("חסרים נתונים: חובה לשלוח volunteerCode ו-requestId");
            error.statusCode = 400;
            throw error;
        }

        // 2. קריאה לסרוויס (משתמשים ב-this.service שקיבלנו ב-super)
        // הערה: שימוש ב-this.service הוא הדרך הנכונה בעבודה עם ירושה (Inheritance)
        const result = await this.service.assignToRequest(volunteerCode, requestId);

        // 3. החזרת תשובה חיובית ללקוח
        return res.status(200).json({
            success: true,
            message: "הבקשה עודכנה בהצלחה לסטטוס 'בטיפול'",
            data: result
        });

    } catch (error) {
        // 4. במידה והסרוויס זרק שגיאה, היא עוברת לטיפול ב-Middleware המרכזי
        next(error);
    }
}
}

// ייצוא מופע של הקונטרולר
module.exports = new VolunteerController();