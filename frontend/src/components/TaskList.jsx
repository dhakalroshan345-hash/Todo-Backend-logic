
import { useState } from 'react';

import useTasks from '../hooks/useTasks';
import TaskSkeleton from './TaskSkeleton';
import EmptyState from './EmptyState';

function getLocalDateString(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
}

function getDueDateStatus(dueDate, isCompleted) {
    if (!dueDate || isCompleted) {
        return null;
    }

    const today = getLocalDateString(new Date());
    const dueDateString = getLocalDateString(new Date(dueDate));

    if (dueDateString < today) return 'Overdue';
    if (dueDateString === today) return 'Due today';

    return 'Upcoming';
}

function TaskList({ tasksToDisplay, emptyTitle, emptyDescription }) {
    const {
        tasks: allTasks,
        loading,
        error,
        editTask,
        removeTask
    } = useTasks();

    const tasks = tasksToDisplay ?? allTasks;

    const [searchTerm, setSearchTerm] = useState('');
    const [sortBy, setSortBy] = useState('newest');
    const [editingId, setEditingId] = useState(null);

    const [editData, setEditData] = useState({
        title: '',
        description: '',
        dueDate: ''
    });

    const [saving, setSaving] = useState(false);
    const [actionLoading, setActionLoading] = useState(null);
    const [message, setMessage] = useState('');
    const [actionError, setActionError] = useState('');

    // Search tasks
    const filteredTasks = tasks.filter(task => {
        const search = searchTerm.trim().toLowerCase();

        return (
            task.title.toLowerCase().includes(search) ||
            (task.description || '').toLowerCase().includes(search)
        );
    });

    // Sort tasks
    const sortedTasks = [...filteredTasks].sort((a, b) => {
        const dateA = new Date(a.createdAt || 0).getTime();
        const dateB = new Date(b.createdAt || 0).getTime();

        if (sortBy === 'oldest') {
            return dateA - dateB;
        }

        if (sortBy === 'dueSoonest' || sortBy === 'dueLatest') {
            if (!a.dueDate && !b.dueDate) return 0;
            if (!a.dueDate) return 1;
            if (!b.dueDate) return -1;

            const dueA = new Date(a.dueDate).getTime();
            const dueB = new Date(b.dueDate).getTime();

            return sortBy === 'dueSoonest'
                ? dueA - dueB
                : dueB - dueA;
        }

        return dateB - dateA;
    });

    // Complete or reopen task
    const handleToggle = async (task) => {
        setActionLoading(task._id);
        setMessage('');
        setActionError('');

        try {
            await editTask(task._id, {
                isCompleted: !task.isCompleted
            });

            setMessage(
                task.isCompleted
                    ? 'Task marked as pending.'
                    : 'Task completed successfully.'
            );
        } catch (error) {
            setActionError(
                error.response?.data?.message ||
                'Failed to update task.'
            );
        } finally {
            setActionLoading(null);
        }
    };

    // Delete task
    const handleDelete = async (id) => {
        const confirmed = window.confirm(
            'Are you sure you want to delete this task?'
        );

        if (!confirmed) return;

        setActionLoading(id);
        setMessage('');
        setActionError('');

        try {
            await removeTask(id);
            setMessage('Task deleted successfully.');
        } catch (error) {
            setActionError(
                error.response?.data?.message ||
                'Failed to delete task.'
            );
        } finally {
            setActionLoading(null);
        }
    };

    // Start editing
    const handleEditStart = (task) => {
        setEditingId(task._id);
        setMessage('');
        setActionError('');

        setEditData({
            title: task.title,
            description: task.description || '',
            dueDate: task.dueDate
                ? getLocalDateString(new Date(task.dueDate))
                : ''
        });
    };

    // Update edit form
    const handleEditChange = (e) => {
        const { name, value } = e.target;

        setEditData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    // Save edited task
    const handleEditSave = async (id) => {
        if (!editData.title.trim()) {
            setActionError('Task title is required.');
            return;
        }

        setSaving(true);
        setActionError('');
        setMessage('');

        try {
            await editTask(id, {
                title: editData.title.trim(),
                description: editData.description.trim(),
                dueDate: editData.dueDate || null
            });

            setEditingId(null);
            setMessage('Task updated successfully.');
        } catch (error) {
            setActionError(
                error.response?.data?.message ||
                'Failed to save changes.'
            );
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return <TaskSkeleton />;
    }

    if (error) {
        return (
            <p className="form-error" role="alert">
                {error}
            </p>
        );
    }

    return (
        <div>
            {message && (
                <p className="form-success" role="status">
                    {message}
                </p>
            )}

            {actionError && (
                <p className="form-error" role="alert">
                    {actionError}
                </p>
            )}

            {/* Search and sorting */}
            <div className="task-toolbar">
                <div className="task-search">
                    <input
                        type="search"
                        value={searchTerm}
                        onChange={e => setSearchTerm(e.target.value)}
                        placeholder="Search tasks by title or description..."
                        aria-label="Search tasks"
                    />
                </div>

                <select
                    className="task-sort"
                    value={sortBy}
                    onChange={e => setSortBy(e.target.value)}
                    aria-label="Sort tasks"
                >
                    <option value="newest">Newest first</option>
                    <option value="oldest">Oldest first</option>
                    <option value="dueSoonest">Due date: earliest</option>
                    <option value="dueLatest">Due date: latest</option>
                </select>
            </div>

            {/* Task list */}
            {sortedTasks.length === 0 ? (
                <EmptyState
                    title={
                        searchTerm
                            ? 'No matching tasks'
                            : emptyTitle || 'No tasks yet'
                    }
                    description={
                        searchTerm
                            ? 'Try searching with a different keyword.'
                            : emptyDescription ||
                              'Your task list is empty. Create your first task to get started.'
                    }
                />
            ) : (
                <div className="task-list">
                    {sortedTasks.map(task => {
                        const dueStatus = getDueDateStatus(
                            task.dueDate,
                            task.isCompleted
                        );

                        return (
                            <article className="task-item" key={task._id}>
                                {editingId === task._id ? (
                                    <div className="task-edit-form">
                                        <input
                                            type="text"
                                            name="title"
                                            value={editData.title}
                                            onChange={handleEditChange}
                                            maxLength={100}
                                            required
                                        />

                                        <textarea
                                            name="description"
                                            value={editData.description}
                                            onChange={handleEditChange}
                                            rows={3}
                                            maxLength={1000}
                                        />

                                        <input
                                            type="date"
                                            name="dueDate"
                                            value={editData.dueDate}
                                            onChange={handleEditChange}
                                        />

                                        <div className="task-actions">
                                            <button
                                                type="button"
                                                onClick={() => handleEditSave(task._id)}
                                                disabled={saving}
                                            >
                                                {saving ? 'Saving...' : 'Save'}
                                            </button>

                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setEditingId(null);
                                                    setActionError('');
                                                }}
                                                disabled={saving}
                                            >
                                                Cancel
                                            </button>
                                        </div>
                                    </div>
                                ) : (
                                    <>
                                        <div className="task-content">
                                            <input
                                                type="checkbox"
                                                checked={task.isCompleted}
                                                disabled={actionLoading === task._id}
                                                onChange={() => handleToggle(task)}
                                                aria-label={`Mark ${task.title} as ${task.isCompleted ? 'pending' : 'completed'}`}
                                            />

                                            <div>
                                                <h3
                                                    className={
                                                        task.isCompleted
                                                            ? 'completed'
                                                            : ''
                                                    }
                                                >
                                                    {task.title}
                                                </h3>

                                                {task.description && (
                                                    <p>{task.description}</p>
                                                )}

                                                {task.dueDate && (
                                                    <div className="task-due-info">
                                                        <small>
                                                            Due: {new Date(task.dueDate).toLocaleDateString()}
                                                        </small>

                                                        {dueStatus && (
                                                            <span
                                                                className={`due-status ${dueStatus.toLowerCase().replace(' ', '-')}`}
                                                            >
                                                                {dueStatus}
                                                            </span>
                                                        )}
                                                    </div>
                                                )}
                                            </div>
                                        </div>

                                        <div className="task-actions">
                                            <button
                                                type="button"
                                                className="edit-button"
                                                onClick={() => handleEditStart(task)}
                                                disabled={actionLoading === task._id}
                                            >
                                                Edit
                                            </button>

                                            <button
                                                type="button"
                                                className="delete-button"
                                                onClick={() => handleDelete(task._id)}
                                                disabled={actionLoading === task._id}
                                            >
                                                {actionLoading === task._id
                                                    ? 'Please wait...'
                                                    : 'Delete'}
                                            </button>
                                        </div>
                                    </>
                                )}
                            </article>
                        );
                    })}
                </div>
            )}
        </div>
    );
}

export default TaskList;
