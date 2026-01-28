// models/Status.js
const mongoose = require('mongoose');

const StatusSchema = new mongoose.Schema({
  code: { type: Number, required: true, unique: true },
  name: { type: String, required: true }
});

module.exports = mongoose.model('Status', StatusSchema, 'statuses');
