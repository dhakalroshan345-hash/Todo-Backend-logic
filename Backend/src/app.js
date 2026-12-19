
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import cookieParser from 'cookie-parser';

import taskRoutes from './routes/task.routes.js';
import authRoutes from './routes/auth.routes.js';

import errorHandler from './middleware/error.middleware.js';
import AppError from './utils/error.js';

const app = express();

const allowedOrigin =
    process.env.CLIENT_URL || 'http://localhost:5173';

// Security headers
app.use(helmet());

// CORS configuration
app.use(cors({
    origin: allowedOrigin,
    credentials: true,
    methods: ['GET', 'POST', 'PATCH', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type']
}));

// Parse cookies
app.use(cookieParser());

// Parse JSON request bodies
app.use(express.json({
    limit: '10kb'
}));

// HTTP request logging
app.use(morgan('dev'));

// Additional browser-origin protection
app.use((req, res, next) => {
    const safeMethods = ['GET', 'HEAD', 'OPTIONS'];

    if (safeMethods.includes(req.method)) {
        return next();
    }

    const origin = req.get('Origin');

    if (origin !== allowedOrigin) {
        return next(
            new AppError('Request origin is not allowed', 403)
        );
    }

    next();
});

// Health check
app.get('/api/health', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'API is healthy'
    });
});

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);

// Handle unknown routes
app.use((req, res, next) => {
    next(
        new AppError(
            `Route ${req.originalUrl} not found`,
            404
        )
    );
});

// Global error handler
app.use(errorHandler);

export default app;
