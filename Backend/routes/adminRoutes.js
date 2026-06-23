const router = require('express').Router();
const { getDashboardStats, getPendingLawyers, verifyLawyer, getAllUsers } = require('../controllers/adminController');
const { protect, adminOnly } = require('../middleware/auth');

router.use(protect, adminOnly); // All admin routes protected

router.get('/stats', getDashboardStats);
router.get('/pending-lawyers', getPendingLawyers);
router.put('/verify-lawyer/:id', verifyLawyer);
router.get('/users', getAllUsers);

module.exports = router;
