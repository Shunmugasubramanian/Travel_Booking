const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  fullName: String,
  email: String,
  date: String,
  package: String,
});

module.exports = mongoose.model('Booking', bookingSchema);
