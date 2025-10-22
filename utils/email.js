const nodemailer = require('nodemailer');

// Create transporter object
const transporter = nodemailer.createTransport({
    service: 'gmail', // You can use other services or direct SMTP setup
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

// @desc    Send booking confirmation email
exports.sendConfirmationEmail = async (booking, user, pkg) => {
    const mailOptions = {
        from: `Travel Booking API <${process.env.EMAIL_USER}>`,
        to: user.email,
        subject: `✅ Booking Confirmation: ${pkg.title}`,
        html: `
            <h1>Your Booking is Confirmed!</h1>
            <p>Dear ${user.name},</p>
            <p>We are pleased to confirm your booking details:</p>
            <ul>
                <li><strong>Package:</strong> ${pkg.title}</li>
                <li><strong>Destination:</strong> ${pkg.destination}</li>
                <li><strong>Seats Booked:</strong> ${booking.seatsBooked}</li>
                <li><strong>Booking ID:</strong> ${booking._id}</li>
                <li><strong>Status:</strong> ${booking.paymentStatus}</li>
            </ul>
            <p>Thank you for traveling with us!</p>
        `,
    };

    try {
        await transporter.sendMail(mailOptions);
        console.log(`Confirmation email sent to ${user.email}`);
    } catch (error) {
        console.error('Nodemailer Error:', error);
    }
};

// **INTEGRATION NOTE:** To fully use this, you would call it inside `createBooking`
// after the booking is created, ensuring you pass the `user` and `pkg` objects.
/*
// Inside createBooking:
// ...
// 3. Send Email Confirmation 
const user = req.user; // already attached by protect middleware
// pkg is already fetched earlier
await sendConfirmationEmail(newBooking, user, pkg); 
*/