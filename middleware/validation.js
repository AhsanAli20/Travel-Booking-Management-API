const Joi = require('joi');

const validate = (schema) => (req, res, next) => {
    const { error } = schema.validate(req.body, {
        abortEarly: false,
        stripUnknown: true 
    });

    if (error) {
        const messages = error.details.map(detail => detail.message);
        return res.status(400).json({ success: false, message: messages });
    }
    next();
};

// Schemas for API routes
exports.authSchema = {
    signup: Joi.object({
        name: Joi.string().trim().min(2).max(50).required(),
        email: Joi.string().email().required(),
        password: Joi.string().min(6).required(),
        role: Joi.number().optional().default(0) // Only for testing, production admin role should be set securely
    }),
    login: Joi.object({
        email: Joi.string().email().required(),
        password: Joi.string().required()
    })
};

exports.packageSchema = {
    create: Joi.object({
        title: Joi.string().trim().required(),
        destination: Joi.string().trim().required(),
        duration: Joi.string().trim().required(),
        price: Joi.number().min(1).required(),
        seats: Joi.number().min(0).required(),
        startDate: Joi.date().min('now').required(),
        description: Joi.string().optional(),
    })
};

exports.bookingSchema = {
    create: Joi.object({
        packageId: Joi.string().hex().length(24).required(), // Requires valid MongoDB ID format
        travelers: Joi.array().items(
            Joi.object({
                name: Joi.string().trim().required(),
                age: Joi.number().min(1).required()
            })
        ).min(1).required(),
    })
};

exports.validate = validate;