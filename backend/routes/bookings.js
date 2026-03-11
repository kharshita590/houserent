const express = require('express');
const router = express.Router();
const { createBooking, getMyBookings, getOwnerBookings, updateBookingStatus } = require('../controllers/bookingController');
const { protect } = require('../middleware/auth');

router.post('/property/:propertyId', protect, createBooking);
router.get('/my', protect, getMyBookings);
router.get('/owner', protect, getOwnerBookings);
router.put('/:id/status', protect, updateBookingStatus);

module.exports = router;
