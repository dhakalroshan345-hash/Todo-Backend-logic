
const errorHandler = (err, req, res, next) => {
    let statusCode = err.statusCode || 500;
    let message = err.message || 'Internal server error';

    // Invalid JSON request body
    if (
        err instanceof SyntaxError &&
        err.status === 400 &&
        'body' in err
    ) {
        statusCode = 400;
        message = 'Invalid JSON request body';
    }

    // Invalid MongoDB ObjectId
    if (err.name === 'CastError') {
        statusCode = 400;
        message = 'Invalid resource ID';
    }

    // MongoDB validation errors
    if (err.name === 'ValidationError') {
        statusCode = 400;
        message = Object.values(err.errors)
            .map(error => error.message)
            .join(', ');
    }

    // Duplicate database records
    if (err.code === 11000) {
        statusCode = 409;
        message = 'A record with this information already exists';
    }

    // JWT errors
    if (
        err.name === 'JsonWebTokenError' ||
        err.name === 'TokenExpiredError' ||
        err.name === 'NotBeforeError'
    ) {
        statusCode = 401;
        message = 'Invalid or expired authentication token';
    }

    // Handle unexpected server errors
    if (statusCode >= 500) {
        console.error(err);

        statusCode = 500;
        message = 'Internal server error';
    }

    res.status(statusCode).json({
        success: false,
        message
    });
};

export default errorHandler;
