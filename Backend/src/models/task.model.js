
import mongoose from 'mongoose';

const taskSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, 'Task title is required'],
            trim: true,
            minlength: [1, 'Task title cannot be empty'],
            maxlength: [100, 'Title cannot exceed 100 characters']
        },

        description: {
            type: String,
            trim: true,
            maxlength: [1000, 'Description cannot exceed 1000 characters'],
            default: ''
        },

        isCompleted: {
            type: Boolean,
            default: false
        },

        dueDate: {
            type: Date,
            default: null
        },

        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: [true, 'Task must belong to a user']
        }
    },
    {
        timestamps: true
    }
);

// Improve user-specific task retrieval
taskSchema.index({
    user: 1,
    createdAt: -1
});

const Task = mongoose.model('Task', taskSchema);

export default Task;
