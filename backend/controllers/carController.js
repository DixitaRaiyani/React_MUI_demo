const carService = require('../services/carService');
const { asyncHandler } = require('../middleware/errorHandler');

/**
 * @desc    Get all cars with pagination, search, and filtering
 * @route   GET /api/cars
 * @access  Public
 */
const getCars = asyncHandler(async (req, res) => {
    const {
        page = 1,
        limit = 50,
        search = '',
        sortBy = 'id',
        sortOrder = 'ASC'
    } = req.query;

    // Parse filters from query string
    let filters = {};
    Object.keys(req.query).forEach(key => {
        if (key.startsWith('filter_')) {
            const columnName = key.replace('filter_', '');
            const filterValue = req.query[key];
            const filterType = req.query[`filterType_${columnName}`] || 'contains';

            if (filterValue && filterValue.trim()) {
                filters[columnName] = {
                    type: filterType,
                    value: filterValue.trim()
                };
            }
        }
    });

    const options = {
        page: parseInt(page),
        limit: parseInt(limit),
        search: search.trim(),
        sortBy,
        sortOrder: sortOrder.toUpperCase(),
        filters
    };

    const result = await carService.getAllCars(options);

    res.status(200).json({
        success: true,
        message: 'Cars retrieved successfully',
        ...result
    });
});

/**
 * @desc    Get single car by ID
 * @route   GET /api/cars/:id
 * @access  Public
 */
const getCarById = asyncHandler(async (req, res) => {
    const { id } = req.params;

    if (!id || isNaN(id)) {
        return res.status(400).json({
            success: false,
            message: 'Invalid car ID provided'
        });
    }

    const car = await carService.getCarById(parseInt(id));

    res.status(200).json({
        success: true,
        message: 'Car retrieved successfully',
        data: car
    });
});

/**
 * @desc    Create new car
 * @route   POST /api/cars
 * @access  Public
 */
const createCar = asyncHandler(async (req, res) => {
    const requiredFields = ['brand', 'model'];
    const missingFields = requiredFields.filter(field => !req.body[field]);

    if (missingFields.length > 0) {
        return res.status(400).json({
            success: false,
            message: `Missing required fields: ${missingFields.join(', ')}`
        });
    }

    const car = await carService.createCar(req.body);

    res.status(201).json({
        success: true,
        message: 'Car created successfully',
        data: car
    });
});

/**
 * @desc    Update car
 * @route   PUT /api/cars/:id
 * @access  Public
 */
const updateCar = asyncHandler(async (req, res) => {
    const { id } = req.params;

    if (!id || isNaN(id)) {
        return res.status(400).json({
            success: false,
            message: 'Invalid car ID provided'
        });
    }

    if (Object.keys(req.body).length === 0) {
        return res.status(400).json({
            success: false,
            message: 'No data provided for update'
        });
    }

    const car = await carService.updateCar(parseInt(id), req.body);

    res.status(200).json({
        success: true,
        message: 'Car updated successfully',
        data: car
    });
});

/**
 * @desc    Delete car
 * @route   DELETE /api/cars/:id
 * @access  Public
 */
const deleteCar = asyncHandler(async (req, res) => {
    const { id } = req.params;

    if (!id || isNaN(id)) {
        return res.status(400).json({
            success: false,
            message: 'Invalid car ID provided'
        });
    }

    const result = await carService.deleteCar(parseInt(id));

    res.status(200).json({
        success: true,
        ...result
    });
});

/**
 * @desc    Get unique values for a column (for filter dropdowns)
 * @route   GET /api/cars/filters/:column
 * @access  Public
 */
const getFilterOptions = asyncHandler(async (req, res) => {
    const { column } = req.params;

    const values = await carService.getUniqueValues(column);

    res.status(200).json({
        success: true,
        message: `Unique values for ${column} retrieved successfully`,
        data: values
    });
});

/**
 * @desc    Get statistics about car data
 * @route   GET /api/cars/stats
 * @access  Public
 */
const getStatistics = asyncHandler(async (req, res) => {
    const stats = await carService.getStatistics();

    res.status(200).json({
        success: true,
        message: 'Statistics retrieved successfully',
        data: stats
    });
});

/**
 * @desc    Search cars (dedicated search endpoint)
 * @route   GET /api/cars/search
 * @access  Public
 */
const searchCars = asyncHandler(async (req, res) => {
    const { q: query, limit = 20 } = req.query;

    if (!query || query.trim().length < 2) {
        return res.status(400).json({
            success: false,
            message: 'Search query must be at least 2 characters long'
        });
    }

    const options = {
        page: 1,
        limit: parseInt(limit),
        search: query.trim(),
        sortBy: 'brand',
        sortOrder: 'ASC'
    };

    const result = await carService.getAllCars(options);

    res.status(200).json({
        success: true,
        message: 'Search completed successfully',
        query: query.trim(),
        ...result
    });
});

module.exports = {
    getCars,
    getCarById,
    createCar,
    updateCar,
    deleteCar,
    getFilterOptions,
    getStatistics,
    searchCars
};
