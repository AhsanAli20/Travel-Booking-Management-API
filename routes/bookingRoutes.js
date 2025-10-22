const express = require('express');
const { createBooking, getMyBookings, cancelBooking } = require('../controllers/bookingController');
const { protect } = require('../middleware/auth');
const { validate, bookingSchema } = require('../middleware/validation'); // <-- IMPORT Joi
const router = express.Router();

// Apply Joi Validation for POST /bookings
router.post('/', protect, validate(bookingSchema.create), createBooking); // <-- Joi Applied

router.get('/me', protect, getMyBookings);
router.put('/cancel/:id', protect, cancelBooking);

module.exports = router;