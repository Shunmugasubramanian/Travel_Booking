// models/Trip.js
const mongoose = require('mongoose');

const tripSchema = new mongoose.Schema({
  title: String,
  description: String,
  location: String,
  date: Date
});

module.exports = mongoose.model('Trip', tripSchema);
