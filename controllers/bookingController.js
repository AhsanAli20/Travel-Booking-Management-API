const Booking = require('../models/Booking');
const Package = require('../models/Package');
const { sendConfirmationEmail } = require('../utils/email'); // For Day 4

// @desc    Create new booking
// @route   POST /api/v1/bookings
exports.createBooking = async (req, res) => {
    const { packageId, travelers } = req.body;
    const seatsBooked = travelers.length;
    const userId = req.user.id;

    if (seatsBooked === 0) {
        return res.status(400).json({ success: false, message: 'Must book at least one seat' });
    }

    const pkg = await Package.findById(packageId);

    if (!pkg || pkg.seats < seatsBooked) {
        return res.status(400).json({ success: false, message: 'Not enough seats available or package not found' });
    }
    
    // 1. Reduce seats (CRITICAL)
    pkg.seats -= seatsBooked;
    await pkg.save();

    // 2. Create Booking
    const newBooking = await Booking.create({
        user: userId,
        package: packageId,
        travelers,
        seatsBooked,
        paymentStatus: 'Pending', 
    });
    
    // 3. Send Email Confirmation (Day 4)
    // Note: You would need to populate user/package details for the email utility
    // sendConfirmationEmail(newBooking, req.user); 

    res.status(201).json({ success: true, data: newBooking });
};

// @desc    Get user bookings
// @route   GET /api/v1/bookings/me
exports.getMyBookings = async (req, res) => {
    const bookings = await Booking.find({ user: req.user.id }).populate('package');
    res.status(200).json({ success: true, count: bookings.length, data: bookings });
};

// @desc    Cancel a booking
// @route   PUT /api/v1/bookings/cancel/:id
exports.cancelBooking = async (req, res) => {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
        return res.status(404).json({ success: false, message: 'Booking not found' });
    }
    
    // Security Check: Only the owner or an Admin can cancel
    if (booking.user.toString() !== req.user.id && req.user.role !== 1) {
        return res.status(403).json({ success: false, message: 'Not authorized to cancel this booking' });
    }

    if (booking.paymentStatus === 'Cancelled') {
         return res.status(400).json({ success: false, message: 'Booking already cancelled' });
    }

    // 1. Restore seats (CRITICAL)
    const pkg = await Package.findById(booking.package);
    if (pkg) {
        pkg.seats += booking.seatsBooked;
        await pkg.save();
    }
    
    // 2. Update status
    booking.paymentStatus = 'Cancelled';
    await booking.save();

    res.status(200).json({ success: true, message: 'Booking cancelled successfully', data: booking });
};