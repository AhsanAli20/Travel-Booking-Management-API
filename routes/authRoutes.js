// routes/authRoutes.js
const express = require('express');
const { signup, login, logout } = require('../controllers/authController');
const { validate, authSchema } = require('../middleware/validation'); // IMPORT Joi
const router = express.Router();

// Apply validation middleware before controller
router.post('/signup', validate(authSchema.signup), signup); 
router.post('/login', validate(authSchema.login), login);
router.get('/logout', logout);

module.exports = router;