import { Router } from 'express';

import {
    createTask,
    getTasks,
    getTask,
    updateTask,
    deleteTask
} from '../controllers/task.controller.js';

import validate from '../middleware/validate.middleware.js';

import {
    createTaskSchema,
    updateTaskSchema,
    taskQuerySchema
} from '../validators/task.validator.js';

const router = Router();

router.post('/', validate(createTaskSchema), createTask);
router.get('/', validate(taskQuerySchema), getTasks);
router.get('/:id', getTask);
router.patch('/:id', validate(updateTaskSchema), updateTask);
router.delete('/:id', deleteTask);

export default router;