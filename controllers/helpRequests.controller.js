// controllers\helpRequests.controller.js
const Controller = require('./controller'); // ייבוא ה-Base Controller
const helpRequestService = require('../services/helpRequests.service');

class HelpRequestController extends Controller {
    constructor() {
        // אנחנו מעבירים את הסרוויס הספציפי ל-constructor של מחלקת האם (super)
        super(helpRequestService); 
    }

    // כאן תוכלי להוסיף בעתיד פונקציות שקיימות רק בבקשות עזרה,
    // כמו למשל פונקציה שמשנה סטטוס של פנייה ל"בטיפול" ברגע שמתנדב מאשר.
}

// אנחנו מייצאים מופע (Instance) מוכן של הקונטרולר
module.exports = new HelpRequestController();