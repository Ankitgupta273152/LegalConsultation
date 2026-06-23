const router = require('express').Router();
const { addReview, getLawyerReviews } = require('../controllers/reviewController');
const { protect } = require('../middleware/auth');

router.post('/', protect, addReview);
router.get('/:lawyerId', getLawyerReviews);

module.exports = router;
