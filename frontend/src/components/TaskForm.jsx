
import { useState } from 'react';

import useTasks from '../hooks/useTasks';

function TaskForm() {
    const { addTask } = useTasks();

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        dueDate: ''
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

        setError('');
        setSuccess('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.title.trim()) {
            setError('Please enter a task title.');
            return;
        }

        setLoading(true);
        setError('');
        setSuccess('');

        try {
            await addTask({
                title: formData.title.trim(),
                description: formData.description.trim(),
                dueDate: formData.dueDate || undefined
            });

            setFormData({
                title: '',
                description: '',
                dueDate: ''
            });

            setSuccess('Your task has been created successfully.');
        } catch (error) {
            setError(
                error.response?.data?.message ||
                'Failed to create your task. Please try again.'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <form className="task-form" onSubmit={handleSubmit}>
            <div className="task-form-heading">
                <h3>Create a New Task</h3>
                <p>Add something you want to accomplish.</p>
            </div>

            {error && (
                <p className="form-error" role="alert">
                    {error}
                </p>
            )}

            {success && (
                <p className="form-success" role="status">
                    {success}
                </p>
            )}

            <div className="form-group">
                <label htmlFor="task-title">Task Title</label>

                <input
                    type="text"
                    id="task-title"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    placeholder="What do you need to accomplish?"
                    maxLength="120"
                    required
                />
            </div>

            <div className="form-group">
                <label htmlFor="task-description">Description</label>

                <textarea
                    id="task-description"
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Add some details about your task..."
                    rows="3"
                    maxLength="3000"
                />
            </div>

            <div className="form-group">
                <label htmlFor="task-due-date">Due Date</label>

                <input
                    type="date"
                    id="task-due-date"
                    name="dueDate"
                    value={formData.dueDate}
                    onChange={handleChange}
                />
            </div>

            <button
                type="submit"
                disabled={loading}
            >
                {loading ? 'Creating Task...' : 'Create Task'}
            </button>
        </form>
    );
}

export default TaskForm;
