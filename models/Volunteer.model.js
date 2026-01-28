// models/Volunteer.js
const mongoose = require('mongoose');

const VolunteerSchema = new mongoose.Schema({
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  phone: { type: String, required: true },
  personalCode: { type: String, required: true, unique: true },
  specialties: [{ type: Number }] 
});

module.exports = mongoose.model('Volunteer', VolunteerSchema);