const router = require('express').Router();
const {
  bookAppointment, getMyAppointments,
  getLawyerAppointments, updateAppointmentStatus,
  getAllAppointments,
} = require('../controllers/appointmentController');
const { protect, adminOnly, lawyerOnly } = require('../middleware/auth');

router.post('/', protect, bookAppointment);
router.get('/my', protect, getMyAppointments);
router.get('/lawyer', protect, lawyerOnly, getLawyerAppointments);
router.put('/:id/status', protect, lawyerOnly, updateAppointmentStatus);
router.get('/all', protect, adminOnly, getAllAppointments);

module.exports = router;
