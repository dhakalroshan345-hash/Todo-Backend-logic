
import jwt from 'jsonwebtoken';

import User from '../models/user.model.js';
import AppError from '../utils/error.js';
import asyncHandler from '../utils/asyncHandler.js';

const COOKIE_NAME = 'token';

const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
    path: '/',
    maxAge: 24 * 60 * 60 * 1000
};

// Generate JWT
const generateToken = (userId) => {
    if (!process.env.JWT_SECRET) {
        throw new AppError('Authentication service is unavailable', 500);
    }

    return jwt.sign(
        { id: userId.toString() },
        process.env.JWT_SECRET,
        { expiresIn: '1d' }
    );
};

// Send authentication cookie
const sendAuthCookie = (res, userId) => {
    const token = generateToken(userId);

    res.cookie(COOKIE_NAME, token, cookieOptions);
};

// Return safe user information
const getUserData = (user) => ({
    id: user._id,
    name: user.name,
    email: user.email
});

// Register user
export const register = asyncHandler(async (req, res) => {
    const { name, email, password } = req.validated.body;

    const existingUser = await User.findOne({ email });

    if (existingUser) {
        throw new AppError('Email is already registered', 409);
    }

    const user = await User.create({
        name,
        email,
        password
    });

    sendAuthCookie(res, user._id);

    res.status(201).json({
        success: true,
        message: 'Account created successfully',
        data: getUserData(user)
    });
});

// Login user
export const login = asyncHandler(async (req, res) => {
    const { email, password } = req.validated.body;

    const user = await User.findOne({ email }).select('+password');

    if (!user || !(await user.comparePassword(password))) {
        throw new AppError('Invalid email or password', 401);
    }

    sendAuthCookie(res, user._id);

    res.status(200).json({
        success: true,
        message: 'Login successful',
        data: getUserData(user)
    });
});

// Logout user
export const logout = asyncHandler(async (req, res) => {
    const { maxAge, ...clearOptions } = cookieOptions;

    res.clearCookie(COOKIE_NAME, clearOptions);

    res.status(200).json({
        success: true,
        message: 'Logged out successfully'
    });
});

// Get current authenticated user
export const getMe = asyncHandler(async (req, res) => {
    res.status(200).json({
        success: true,
        data: getUserData(req.user)
    });
});
