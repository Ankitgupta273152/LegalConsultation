const Appointment = require('../models/Appointment');
const Lawyer = require('../models/Lawyer');

// POST /api/appointments - book appointment
const bookAppointment = async (req, res) => {
  try {
    const { lawyerId, date, time, consultationType, notes } = req.body;
    const lawyer = await Lawyer.findById(lawyerId);
    if (!lawyer || !lawyer.isVerified) return res.status(404).json({ message: 'Lawyer not found or not verified' });

    const appointment = await Appointment.create({
      user: req.user._id, lawyer: lawyerId,
      date, time, consultationType, notes,
    });
    res.status(201).json(appointment);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/appointments/my - user's appointments
const getMyAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find({ user: req.user._id })
      .populate({ path: 'lawyer', populate: { path: 'user', select: 'name email' } })
      .sort({ createdAt: -1 });
    res.json(appointments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/appointments/lawyer - lawyer's incoming appointments
const getLawyerAppointments = async (req, res) => {
  try {
    const lawyer = await Lawyer.findOne({ user: req.user._id });
    if (!lawyer) return res.status(404).json({ message: 'Lawyer profile not found' });

    const appointments = await Appointment.find({ lawyer: lawyer._id })
      .populate('user', 'name email phone')
      .sort({ createdAt: -1 });
    res.json(appointments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// PUT /api/appointments/:id/status - lawyer updates status
const updateAppointmentStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const appointment = await Appointment.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    if (!appointment) return res.status(404).json({ message: 'Appointment not found' });
    res.json(appointment);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/appointments/all - admin
const getAllAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find()
      .populate('user', 'name email')
      .populate({ path: 'lawyer', populate: { path: 'user', select: 'name' } })
      .sort({ createdAt: -1 });
    res.json(appointments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { bookAppointment, getMyAppointments, getLawyerAppointments, updateAppointmentStatus, getAllAppointments };
