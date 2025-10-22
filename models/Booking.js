const mongoose = require('mongoose');

const BookingSchema = new mongoose.Schema({
    user: { 
        type: mongoose.Schema.ObjectId, 
        ref: 'User', 
        required: true 
    },
    package: { 
        type: mongoose.Schema.ObjectId, 
        ref: 'Package', 
        required: true 
    },
    travelers: [{
        name: { type: String, required: true },
        age: { type: Number, required: true },
    }],
    seatsBooked: { 
        type: Number, 
        required: true, 
        min: 1 
    },
    bookingDate: { 
        type: Date, 
        default: Date.now 
    },
    paymentStatus: { 
        type: String, 
        enum: ['Pending', 'Paid', 'Cancelled'], 
        default: 'Pending' 
    },
}, { timestamps: true });

module.exports = mongoose.model('Booking', BookingSchema);