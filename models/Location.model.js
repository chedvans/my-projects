// models/Location.js
const mongoose = require('mongoose');

const LocationSchema = new mongoose.Schema({
  code: { type: Number, required: true, unique: true },
  name: { type: String, required: true }
});

module.exports = mongoose.model('Location', LocationSchema, 'locations');
