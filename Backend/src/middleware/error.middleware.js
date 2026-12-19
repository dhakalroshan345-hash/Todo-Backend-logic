
const errorHandler = (err, req, res, next) => {
    let statusCode = err.statusCode || 500;
    let message = err.message || 'Internal server error';

    if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
        statusCode = 400;
        message = 'Invalid JSON request body';
    }

    if (err.name === 'CastError') {
        statusCode = 400;
        message = 'Invalid resource ID';
    }

    if (err.name === 'ValidationError') {
        statusCode = 400;
        message = Object.values(err.errors)
            .map(error => error.message)
            .join(', ');
    }

    if (err.code === 11000) {
        statusCode = 409;
        message = 'Duplicate resource';
    }

    if (statusCode >= 500) {
        console.error(err);
        message = 'Internal server error';
    }

    res.status(statusCode).json({
        success: false,
        message
    });
};

export default errorHandler;
