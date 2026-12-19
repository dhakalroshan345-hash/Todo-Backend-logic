
import { z } from 'zod';

// Registration validation
export const registerSchema = z.object({
    body: z.object({
        name: z
            .string()
            .trim()
            .min(2, 'Name must contain at least 2 characters')
            .max(50, 'Name cannot exceed 50 characters'),

        email: z
            .string()
            .trim()
            .email('Please enter a valid email address')
            .max(254, 'Email cannot exceed 254 characters')
            .transform(value => value.toLowerCase()),

        password: z
            .string()
            .min(8, 'Password must contain at least 8 characters')
            .max(72, 'Password cannot exceed 72 characters')
    }).strict()
});

// Login validation
export const loginSchema = z.object({
    body: z.object({
        email: z
            .string()
            .trim()
            .email('Please enter a valid email address')
            .max(254, 'Email cannot exceed 254 characters')
            .transform(value => value.toLowerCase()),

        password: z
            .string()
            .min(1, 'Password is required')
            .max(72, 'Password cannot exceed 72 characters')
    }).strict()
});
