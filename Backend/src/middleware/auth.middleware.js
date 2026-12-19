
import jwt from 'jsonwebtoken';

import User from '../models/user.model.js';
import AppError from '../utils/error.js';
import asyncHandler from '../utils/asyncHandler.js';

const protect = asyncHandler(async (req, res, next) => {
    const token = req.cookies?.token;

    // Check authentication cookie
    if (!token) {
        throw new AppError('Authentication required. Please log in.', 401);
    }

    // Verify JWT configuration
    if (!process.env.JWT_SECRET) {
        throw new AppError('Authentication service is unavailable', 500);
    }

    let decoded;

    try {
        decoded = jwt.verify(token, process.env.JWT_SECRET);
    } catch (error) {
        if (
            error.name === 'TokenExpiredError' ||
            error.name === 'JsonWebTokenError' ||
            error.name === 'NotBeforeError'
        ) {
            throw new AppError('Invalid or expired authentication token. Please log in again.', 401);
        }

        throw error;
    }

    // Find authenticated user
    const user = await User.findById(decoded.id);

    if (!user) {
        throw new AppError('User no longer exists. Please log in again.', 401);
    }

    // Attach authenticated user to request
    req.user = user;

    next();
});

export default protect;
