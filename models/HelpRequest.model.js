// models\HelpRequest.model.js
const mongoose = require('mongoose');

// הגדרת תת-סכימה לאובייקטים המורכבים (כדי שיתאימו לנתונים שלך)
const NestedObjectSchema = new mongoose.Schema({
  code: { type: Number },
  name: { type: String }
}, { _id: false }); // ביטול יצירת ID פנימי לכל תת-אובייקט

const HelpRequestSchema = new mongoose.Schema({
  // שינוי מ-ObjectId לאובייקט שמכיל קוד ושם
  location: { type: NestedObjectSchema, required: true },
  description: { type: String, required: true },
  contactPhone: { type: String, required: true },
  status: { type: NestedObjectSchema, required: true },
  peopleCount: { type: Number, required: true },
  priority: { type: NestedObjectSchema, required: true },
  volunteerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Volunteer', default: null }
});

module.exports = mongoose.model('HelpRequest', HelpRequestSchema, 'helpRequests');