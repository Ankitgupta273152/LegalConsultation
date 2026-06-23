const Lawyer = require('../models/Lawyer');
const cloudinary = require('../config/cloudinary');

// GET /api/lawyers - with filters
const getLawyers = async (req, res) => {
  try {
    const { specialization, location, minFee, maxFee, experience } = req.query;
    const filter = { isVerified: true, isActive: true };

    if (specialization) filter.specialization = { $regex: specialization, $options: 'i' };
    if (location) filter.location = { $regex: location, $options: 'i' };
    if (experience) filter.experience = { $gte: Number(experience) };
    if (minFee || maxFee) {
      filter.consultationFee = {};
      if (minFee) filter.consultationFee.$gte = Number(minFee);
      if (maxFee) filter.consultationFee.$lte = Number(maxFee);
    }

    const lawyers = await Lawyer.find(filter).populate('user', 'name email phone');
    res.json(lawyers);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/lawyers/:id
const getLawyerById = async (req, res) => {
  try {
    const lawyer = await Lawyer.findById(req.params.id).populate('user', 'name email phone');
    if (!lawyer) return res.status(404).json({ message: 'Lawyer not found' });
    res.json(lawyer);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST /api/lawyers/register - lawyer registers profile
const registerLawyerProfile = async (req, res) => {
  try {
    const existing = await Lawyer.findOne({ user: req.user._id });
    if (existing) return res.status(400).json({ message: 'Profile already exists' });

    const lawyer = await Lawyer.create({ ...req.body, user: req.user._id });
    res.status(201).json(lawyer);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// PUT /api/lawyers/profile - update own profile
const updateLawyerProfile = async (req, res) => {
  try {
    const lawyer = await Lawyer.findOneAndUpdate(
      { user: req.user._id },
      req.body,
      { new: true }
    );
    if (!lawyer) return res.status(404).json({ message: 'Profile not found' });
    res.json(lawyer);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST /api/lawyers/upload-doc - upload doc URL (Cloudinary)
const uploadDocument = async (req, res) => {
  try {
    const { documentUrl } = req.body;
    if (!documentUrl) return res.status(400).json({ message: 'Document URL required' });

    const lawyer = await Lawyer.findOneAndUpdate(
      { user: req.user._id },
      { $push: { documents: documentUrl } },
      { new: true }
    );
    res.json({ message: 'Document added', lawyer });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/lawyers/my-profile
const getMyProfile = async (req, res) => {
  try {
    const lawyer = await Lawyer.findOne({ user: req.user._id }).populate('user', 'name email phone');
    if (!lawyer) return res.status(404).json({ message: 'Profile not found' });
    res.json(lawyer);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getLawyers, getLawyerById, registerLawyerProfile, updateLawyerProfile, uploadDocument, getMyProfile };
