const mongoose = require('mongoose');

const PackageSchema = new mongoose.Schema({
    title: { type: String, required: true, unique: true },
    destination: { type: String, required: true },
    duration: { type: String, required: true },
    price: { type: Number, required: true },
    seats: { type: Number, required: true, min: 0 },
    startDate: { type: Date, required: true },
    description: { type: String },
    isActive: { type: Boolean, default: true },
}, { timestamps: true });

module.exports = mongoose.model('Package', PackageSchema);