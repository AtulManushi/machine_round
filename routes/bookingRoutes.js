const express = require('express');
const router = express.Router();
const controller = require('../controller/bookingController');
const auth = require('../middleware/auth')

router.post('/bookings', auth, controller.createBooking);
router.get('/bookings/my', auth, controller.myBookings)

module.exports = router;