const Package = require('../models/Package');

// @desc    Get all packages (with filtering/search)
// @route   GET /api/v1/packages
exports.getAllPackages = async (req, res) => {
    try {
        let query = {};

        // Filtering by destination
        if (req.query.destination) {
            query.destination = { $regex: req.query.destination, $options: 'i' };
        }
        
        // Filtering by start date (e.g., /packages?startDate[gte]=2023-01-01)
        if (req.query.startDate) {
            query.startDate = req.query.startDate;
        }

        const packages = await Package.find(query);
        res.status(200).json({ success: true, count: packages.length, data: packages });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error fetching packages' });
    }
};

// @desc    Get single package
// @route   GET /api/v1/packages/:id
exports.getPackageById = async (req, res) => {
    const pkg = await Package.findById(req.params.id);
    if (!pkg) {
        return res.status(404).json({ success: false, message: 'Package not found' });
    }
    res.status(200).json({ success: true, data: pkg });
};

// @desc    Create new package (ADMIN ONLY)
// @route   POST /api/v1/packages
exports.createPackage = async (req, res) => {
    const pkg = await Package.create(req.body);
    res.status(201).json({ success: true, data: pkg });
};

// @desc    Update package (ADMIN ONLY)
// @route   PUT /api/v1/packages/:id
exports.updatePackage = async (req, res) => {
    const pkg = await Package.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true
    });
    if (!pkg) {
        return res.status(404).json({ success: false, message: 'Package not found' });
    }
    res.status(200).json({ success: true, data: pkg });
};

// @desc    Delete package (ADMIN ONLY)
// @route   DELETE /api/v1/packages/:id
exports.deletePackage = async (req, res) => {
    const pkg = await Package.findByIdAndDelete(req.params.id);
    if (!pkg) {
        return res.status(404).json({ success: false, message: 'Package not found' });
    }
    res.status(200).json({ success: true, data: {} });
};