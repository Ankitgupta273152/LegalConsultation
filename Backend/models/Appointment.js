const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
  user:            { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  lawyer:          { type: mongoose.Schema.Types.ObjectId, ref: 'Lawyer', required: true },
  date:            { type: String, required: true },
  time:            { type: String, required: true },
  consultationType:{ type: String, enum: ['audio', 'video', 'chat'], default: 'video' },
  status:          { type: String, enum: ['pending', 'accepted', 'rejected', 'completed'], default: 'pending' },
  notes:           { type: String },
  documents:       [String], // shared doc URLs
  createdAt:       { type: Date, default: Date.now },
});

module.exports = mongoose.model('Appointment', appointmentSchema);
