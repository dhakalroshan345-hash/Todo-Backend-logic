
import useTasks from '../hooks/useTasks';

function getLocalDateString(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
}

function TaskStats() {
    const { tasks } = useTasks();

    const totalTasks = tasks.length;

    const completedTasks = tasks.filter(
        task => task.isCompleted
    ).length;

    const pendingTasks = totalTasks - completedTasks;

    const today = getLocalDateString(new Date());

    const overdueTasks = tasks.filter(task => {
        if (!task.dueDate || task.isCompleted) {
            return false;
        }

        const dueDate = getLocalDateString(
            new Date(task.dueDate)
        );

        return dueDate < today;
    }).length;

    const progress = totalTasks > 0
        ? Math.round((completedTasks / totalTasks) * 100)
        : 0;

    return (
        <section className="task-stats">
            <div className="stat-card">
                <span>Total Tasks</span>
                <h3>{totalTasks}</h3>
            </div>

            <div className="stat-card">
                <span>Completed</span>
                <h3>{completedTasks}</h3>
            </div>

            <div className="stat-card">
                <span>Pending</span>
                <h3>{pendingTasks}</h3>
            </div>

            <div className="stat-card overdue-stat-card">
                <span>Overdue</span>
                <h3>{overdueTasks}</h3>
            </div>

            <div className="stat-card progress-card">
                <div className="progress-heading">
                    <span>Overall Progress</span>
                    <strong>{progress}%</strong>
                </div>

                <div
                    className="progress-track"
                    role="progressbar"
                    aria-label="Overall task completion"
                    aria-valuenow={progress}
                    aria-valuemin={0}
                    aria-valuemax={100}
                >
                    <div
                        className="progress-fill"
                        style={{ width: `${progress}%` }}
                    />
                </div>
            </div>
        </section>
    );
}

export default TaskStats;
