const User = require('../models/User');
const Lawyer = require('../models/Lawyer');
const Appointment = require('../models/Appointment');

// GET /api/admin/stats
const getDashboardStats = async (req, res) => {
  try {
    const [totalUsers, totalLawyers, pendingVerifications, totalAppointments] = await Promise.all([
      User.countDocuments({ role: 'user' }),
      Lawyer.countDocuments({ isVerified: true }),
      Lawyer.countDocuments({ isVerified: false }),
      Appointment.countDocuments(),
    ]);
    res.json({ totalUsers, totalLawyers, pendingVerifications, totalAppointments });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/admin/pending-lawyers
const getPendingLawyers = async (req, res) => {
  try {
    const lawyers = await Lawyer.find({ isVerified: false }).populate('user', 'name email phone');
    res.json(lawyers);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// PUT /api/admin/verify-lawyer/:id
const verifyLawyer = async (req, res) => {
  try {
    const lawyer = await Lawyer.findByIdAndUpdate(
      req.params.id,
      { isVerified: req.body.isVerified },
      { new: true }
    );
    if (!lawyer) return res.status(404).json({ message: 'Lawyer not found' });
    res.json({ message: `Lawyer ${req.body.isVerified ? 'verified' : 'rejected'}`, lawyer });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/admin/users
const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 });
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getDashboardStats, getPendingLawyers, verifyLawyer, getAllUsers };
