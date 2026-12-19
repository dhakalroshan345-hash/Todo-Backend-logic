
import { Router } from 'express';

import {
    register,
    login,
    logout,
    getMe
} from '../controllers/auth.controller.js';

import validate from '../middleware/validate.middleware.js';
import protect from '../middleware/auth.middleware.js';

import {
    registerSchema,
    loginSchema
} from '../validators/auth.validator.js';

const router = Router();

// Register a new account
router.post(
    '/register',
    validate(registerSchema),
    register
);

// Login an existing account
router.post(
    '/login',
    validate(loginSchema),
    login
);

// Logout and clear authentication cookie
router.post(
    '/logout',
    logout
);

// Get currently authenticated user
router.get(
    '/me',
    protect,
    getMe
);

export default router;
