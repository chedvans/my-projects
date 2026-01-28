// models/Specialty.js
const mongoose = require('mongoose');

const SpecialtySchema = new mongoose.Schema({
  code: { type: Number, required: true, unique: true },
  name: { type: String, required: true }
});

module.exports = mongoose.model('Specialty', SpecialtySchema, 'specialties');
