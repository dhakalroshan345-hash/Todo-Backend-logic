
import jwt from 'jsonwebtoken';
import User from '../models/user.model.js';
import AppError from '../utils/error.js';
import asyncHandler from '../utils/asyncHandler.js';

// Generate JWT
const generateToken = (userId) => {
    return jwt.sign(
        { id: userId },
        process.env.JWT_SECRET,
        { expiresIn: '1d' }
    );
};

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

    const token = generateToken(user._id);

    res.status(201).json({
        success: true,
        message: 'Account created successfully',
        token,
        data: {
            id: user._id,
            name: user.name,
            email: user.email
        }
    });
});

// Login user
export const login = asyncHandler(async (req, res) => {
    const { email, password } = req.validated.body;

    const user = await User.findOne({ email }).select('+password');

    if (!user || !(await user.comparePassword(password))) {
        throw new AppError('Invalid email or password', 401);
    }

    const token = generateToken(user._id);

    res.status(200).json({
        success: true,
        message: 'Login successful',
        token,
        data: {
            id: user._id,
            name: user.name,
            email: user.email
        }
    });
});
