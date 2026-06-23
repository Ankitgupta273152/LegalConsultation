const mongoose = require('mongoose');

const lawyerSchema = new mongoose.Schema({
  user:            { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  specialization:  { type: String, required: true },
  barNumber:       { type: String, required: true },
  experience:      { type: Number, required: true }, // years
  consultationFee: { type: Number, required: true },
  location:        { type: String },
  bio:             { type: String },
  availability:    [{ day: String, slots: [String] }], // e.g. [{day:"Monday", slots:["10:00","11:00"]}]
  documents:       [String], // Cloudinary URLs
  isVerified:      { type: Boolean, default: false },
  isActive:        { type: Boolean, default: true },
  ratings:         { type: Number, default: 0 },
  totalReviews:    { type: Number, default: 0 },
  createdAt:       { type: Date, default: Date.now },
});

module.exports = mongoose.model('Lawyer', lawyerSchema);
