const express = require('express');
const router = express.Router();

const {
    getCars,
    getCarById,
    createCar,
    updateCar,
    deleteCar,
    getFilterOptions,
    getStatistics,
    searchCars
} = require('../controllers/carController');

// Statistics route (must be before /:id route)
router.get('/stats', getStatistics);

// Search route
router.get('/search', searchCars);

// Filter options route
router.get('/filters/:column', getFilterOptions);

// CRUD routes
router.route('/')
    .get(getCars)
    .post(createCar);

router.route('/:id')
    .get(getCarById)
    .put(updateCar)
    .delete(deleteCar);

module.exports = router;
