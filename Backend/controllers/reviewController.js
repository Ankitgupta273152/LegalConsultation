const Review = require('../models/Review');
const Lawyer = require('../models/Lawyer');

// POST /api/reviews
const addReview = async (req, res) => {
  try {
    const { lawyerId, appointmentId, rating, comment } = req.body;
    const lawyer = await Lawyer.findById(lawyerId);
    if (!lawyer) return res.status(404).json({ message: 'Lawyer not found' });

    const review = await Review.create({
      user: req.user._id, lawyer: lawyerId,
      appointment: appointmentId, rating, comment,
    });

    // Recalculate average rating
    const reviews = await Review.find({ lawyer: lawyerId });
    const avg = reviews.reduce((a, r) => a + r.rating, 0) / reviews.length;
    await Lawyer.findByIdAndUpdate(lawyerId, { ratings: avg.toFixed(1), totalReviews: reviews.length });

    res.status(201).json(review);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/reviews/:lawyerId
const getLawyerReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ lawyer: req.params.lawyerId })
      .populate('user', 'name')
      .sort({ createdAt: -1 });
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { addReview, getLawyerReviews };
