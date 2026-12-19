
import Task from '../models/task.model.js';
import AppError from '../utils/error.js';
import asyncHandler from '../utils/asyncHandler.js';

// Create task
export const createTask = asyncHandler(async (req, res) => {
    const task = await Task.create({
        ...req.validated.body,
        user: req.user._id
    });

    res.status(201).json({
        success: true,
        message: 'Task created successfully',
        data: task
    });
});

// Get all tasks
export const getTasks = asyncHandler(async (req, res) => {
    const { completed, page, limit } = req.validated.query;

    const filter = {
        user: req.user._id
    };

    if (completed !== undefined) {
        filter.isCompleted = completed === 'true';
    }

    const skip = (page - 1) * limit;

    const [tasks, total] = await Promise.all([
        Task.find(filter)
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit),
        Task.countDocuments(filter)
    ]);

    res.status(200).json({
        success: true,
        message: 'Tasks retrieved successfully',
        data: tasks,
        pagination: {
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit)
        }
    });
});

// Get single task
export const getTask = asyncHandler(async (req, res) => {
    const task = await Task.findOne({
        _id: req.params.id,
        user: req.user._id
    });

    if (!task) {
        throw new AppError('Task not found', 404);
    }

    res.status(200).json({
        success: true,
        message: 'Task retrieved successfully',
        data: task
    });
});

// Update task
export const updateTask = asyncHandler(async (req, res) => {
    const task = await Task.findOneAndUpdate(
        {
            _id: req.params.id,
            user: req.user._id
        },
        req.validated.body,
        {
            new: true,
            runValidators: true
        }
    );

    if (!task) {
        throw new AppError('Task not found', 404);
    }

    res.status(200).json({
        success: true,
        message: 'Task updated successfully',
        data: task
    });
});

// Delete task
export const deleteTask = asyncHandler(async (req, res) => {
    const task = await Task.findOneAndDelete({
        _id: req.params.id,
        user: req.user._id
    });

    if (!task) {
        throw new AppError('Task not found', 404);
    }

    res.status(200).json({
        success: true,
        message: 'Task deleted successfully'
    });
});
