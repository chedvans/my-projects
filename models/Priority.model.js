// models/Priority.js
const mongoose = require('mongoose');

const PrioritySchema = new mongoose.Schema({
  code: { type: Number, required: true, unique: true },
  name: { type: String, required: true }
});

module.exports = mongoose.model('Priority', PrioritySchema, 'priorities');
