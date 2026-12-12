import { z } from 'zod';

const taskFields = {
    title: z.string().trim().min(1).max(100),
    description: z.string().trim().optional(),
    isCompleted: z.boolean(),
    dueDate: z.coerce.date()
};

export const createTaskSchema = z.object({
    body: z.object({
        title: taskFields.title,
        description: taskFields.description,
        isCompleted: taskFields.isCompleted.optional(),
        dueDate: taskFields.dueDate.optional()
    }).strict()
});

export const updateTaskSchema = z.object({
    body: z.object({
        title: taskFields.title.optional(),
        description: taskFields.description.optional(),
        isCompleted: taskFields.isCompleted.optional(),
        dueDate: taskFields.dueDate.nullable().optional()
    }).strict().refine(
        data => Object.keys(data).length > 0,
        'Provide at least one field to update'
    )
});

export const taskQuerySchema = z.object({
    query: z.object({
        completed: z.enum(['true', 'false']).optional(),
        page: z.coerce.number().int().min(1).default(1),
        limit: z.coerce.number().int().min(1).max(100).default(10)
    })
});