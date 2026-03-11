const Booking = require('../models/Booking');
const Property = require('../models/Property');

// @desc Create booking request
const createBooking = async (req, res) => {
  try {
    const property = await Property.findById(req.params.propertyId);
    if (!property || !property.isAvailable) {
      return res.status(404).json({ success: false, message: 'Property not available' });
    }

    if (property.owner.toString() === req.user._id.toString()) {
      return res.status(400).json({ success: false, message: 'Cannot book your own property' });
    }

    const existing = await Booking.findOne({
      property: property._id,
      tenant: req.user._id,
      status: { $in: ['pending', 'approved'] }
    });
    if (existing) {
      return res.status(400).json({ success: false, message: 'You already have an active booking for this property' });
    }

    const booking = await Booking.create({
      property: property._id,
      tenant: req.user._id,
      owner: property.owner,
      ...req.body
    });

    await booking.populate(['property', 'tenant', 'owner']);
    res.status(201).json({ success: true, booking });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc Get my bookings (as tenant)
const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ tenant: req.user._id })
      .populate('property', 'title location price images type')
      .populate('owner', 'name email phone')
      .sort({ createdAt: -1 });
    res.json({ success: true, bookings });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc Get booking requests for owner's properties
const getOwnerBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ owner: req.user._id })
      .populate('property', 'title location price images type')
      .populate('tenant', 'name email phone')
      .sort({ createdAt: -1 });
    res.json({ success: true, bookings });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc Update booking status
const updateBookingStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ success: false, message: 'Booking not found' });

    // Owner can approve/reject; tenant can cancel
    const isOwner = booking.owner.toString() === req.user._id.toString();
    const isTenant = booking.tenant.toString() === req.user._id.toString();

    if (!isOwner && !isTenant && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    booking.status = status;
    await booking.save();

    // If approved, mark property as rented
    if (status === 'approved') {
      await Property.findByIdAndUpdate(booking.property, { isAvailable: false, status: 'rented' });
    }

    res.json({ success: true, booking });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { createBooking, getMyBookings, getOwnerBookings, updateBookingStatus };
