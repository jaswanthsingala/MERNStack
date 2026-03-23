const mongoose = require('mongoose');

// Stores information when a user registers for a specific event
const registrationSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  college: { type: String, required: true },
  branch: { type: String, required: true },
  event: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Registration', registrationSchema);
