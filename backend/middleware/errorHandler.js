const errorHandler = (err, req, res, next) => {
    console.error('Error Stack:', err.stack);

    // Default error
    let error = { ...err };
    error.message = err.message;

    // MySQL error handling
    if (err.code === 'ER_DUP_ENTRY') {
        const message = 'Duplicate field value entered';
        error = { message, statusCode: 400 };
    }

    if (err.code === 'ER_NO_SUCH_TABLE') {
        const message = 'Database table not found';
        error = { message, statusCode: 500 };
    }

    if (err.code === 'ECONNREFUSED') {
        const message = 'Database connection refused';
        error = { message, statusCode: 500 };
    }

    // Validation error
    if (err.name === 'ValidationError') {
        const message = Object.values(err.errors).map(val => val.message);
        error = { message, statusCode: 400 };
    }

    res.status(error.statusCode || 500).json({
        success: false,
        error: error.message || 'Server Error',
        ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
    });
};

const asyncHandler = (fn) => (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
};

module.exports = {
    errorHandler,
    asyncHandler
};
