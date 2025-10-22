const User = require('../models/User');

// Helper function to send token
const sendTokenResponse = (user, statusCode, res) => {
    const token = user.getSignedJwtToken();
    res.status(statusCode).json({ success: true, token });
};

// @desc    Register user
// @route   POST /api/v1/auth/signup
exports.signup = async (req, res) => {
    const { name, email, password, role } = req.body;
    
    // Check if user exists
    if (await User.findOne({ email })) {
        return res.status(400).json({ success: false, message: 'User already exists' });
    }

    const user = await User.create({ name, email, password, role });
    sendTokenResponse(user, 201, res);
};

// @desc    Login user
// @route   POST /api/v1/auth/login
exports.login = async (req, res) => {
    const { email, password } = req.body;

    // Validate email and password
    if (!email || !password) {
        return res.status(400).json({ success: false, message: 'Please provide email and password' });
    }

    // Select password manually as it's excluded by default
    const user = await User.findOne({ email }).select('+password'); 

    if (!user) {
        return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    // Check if password matches
    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
        return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    sendTokenResponse(user, 200, res);
};

// @desc    Log user out / clear cookie (Stateless, mostly client-side action)
// @route   GET /api/v1/auth/logout
exports.logout = (req, res) => {
    // In a stateless JWT system, the client simply deletes the token.
    // We send a success message to confirm the route works.
    res.json({ success: true, message: 'Logged out successfully' });
};