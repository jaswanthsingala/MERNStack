const mongoose = require('mongoose');

// Schema representing an event that users can register for
const eventSchema = new mongoose.Schema({
  name: { type: String, required: true },
  date: { type: Date, required: true },
  time: { type: String, required: true },
  location: { type: String, required: true },
});

module.exports = mongoose.model('Event', eventSchema);
