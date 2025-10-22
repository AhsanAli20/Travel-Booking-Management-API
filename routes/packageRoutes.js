// routes/packageRoutes.js

const express = require('express');
const { 
    getAllPackages, getPackageById, createPackage, 
    updatePackage, deletePackage 
} = require('../controllers/packageController');
const { protect, authorize } = require('../middleware/auth');
const { validate, packageSchema } = require('../middleware/validation'); 
const router = express.Router(); // 👈 Router ko initialize karna zaruri hai

// PUBLIC GET ROUTES (Yeh line zarur honi chahiye)
router.get('/', getAllPackages); 
router.get('/:id', getPackageById); 

// Admin Routes
router.post('/', protect, authorize(1), validate(packageSchema.create), createPackage);
router.put('/:id', protect, authorize(1), validate(packageSchema.create), updatePackage); 
router.delete('/:id', protect, authorize(1), deletePackage);

module.exports = router; // 👈 Router ko export karna zaruri hai