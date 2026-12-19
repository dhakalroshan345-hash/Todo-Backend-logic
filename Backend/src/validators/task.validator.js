
import { z } from 'zod';

const taskFields = {
    title: z
        .string()
        .trim()
        .min(1, 'Task title is required')
        .max(100, 'Task title cannot exceed 100 characters'),

    description: z
        .string()
        .trim()
        .max(1000, 'Description cannot exceed 1000 characters'),

    isCompleted: z.boolean(),

    dueDate: z.coerce.date({
        error: 'Please provide a valid due date'
    })
};

// Create task validation
export const createTaskSchema = z.object({
    body: z.object({
        title: taskFields.title,
        description: taskFields.description.optional(),
        isCompleted: taskFields.isCompleted.optional().default(false),
        dueDate: taskFields.dueDate.optional()
    }).strict()
});

// Update task validation
export const updateTaskSchema = z.object({
    body: z.object({
        title: taskFields.title.optional(),
        description: taskFields.description.optional(),
        isCompleted: taskFields.isCompleted.optional(),
        dueDate: taskFields.dueDate.nullable().optional()
    })
        .strict()
        .refine(
            data => Object.keys(data).length > 0,
            {
                message: 'Provide at least one field to update'
            }
        )
});

// Get tasks query validation
export const taskQuerySchema = z.object({
    query: z.object({
        completed: z.enum(['true', 'false']).optional(),

        page: z.coerce
            .number()
            .int()
            .min(1)
            .default(1),

        limit: z.coerce
            .number()
            .int()
            .min(1)
            .max(100)
            .default(10)
    }).strict()
});
