const router = require('express').Router();
const {
  getLawyers, getLawyerById,
  registerLawyerProfile, updateLawyerProfile,
  uploadDocument, getMyProfile,
} = require('../controllers/lawyerController');
const { protect, lawyerOnly } = require('../middleware/auth');

router.get('/', getLawyers);
router.get('/my-profile', protect, lawyerOnly, getMyProfile);
router.get('/:id', getLawyerById);
router.post('/register', protect, lawyerOnly, registerLawyerProfile);
router.put('/profile', protect, lawyerOnly, updateLawyerProfile);
router.post('/upload-doc', protect, lawyerOnly, uploadDocument);

module.exports = router;
