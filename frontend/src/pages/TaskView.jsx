
import { useEffect } from 'react';
import { useParams, Navigate } from 'react-router-dom';

import Sidebar from '../components/Sidebar';
import Topbar from '../components/Topbar';
import TaskList from '../components/TaskList';

import useTaskFilter from '../hooks/useTaskFilter';
import useTasks from '../hooks/useTasks';

const pageDetails = {
    all: {
        title: 'All Tasks',
        description: 'View and manage all your tasks.',
        emptyTitle: 'No tasks yet',
        emptyDescription: 'Create your first task to start organizing your day.'
    },

    upcoming: {
        title: 'Upcoming Tasks',
        description: 'Keep track of tasks scheduled for future dates.',
        emptyTitle: 'Nothing scheduled',
        emptyDescription: 'You have no upcoming incomplete tasks.'
    },

    overdue: {
        title: 'Overdue Tasks',
        description: 'Review tasks that have passed their due dates.',
        emptyTitle: 'You are all caught up!',
        emptyDescription: 'You have no overdue tasks.'
    },

    completed: {
        title: 'Completed Tasks',
        description: 'Review the tasks you have completed.',
        emptyTitle: 'No completed tasks',
        emptyDescription: 'Complete a task and it will appear here.'
    }
};

function TaskView() {
    const { filter } = useParams();
    const { fetchTasks } = useTasks();

    const validFilter = Object.hasOwn(pageDetails, filter);

    const filteredTasks = useTaskFilter(
        validFilter ? filter : 'all'
    );

    useEffect(() => {
        fetchTasks();
    }, [fetchTasks]);

    if (!validFilter) {
        return <Navigate to="/dashboard" replace />;
    }

    const details = pageDetails[filter];

    return (
        <div className="dashboard-layout">
            <Sidebar />

            <main className="dashboard-main">
                <Topbar />

                <section className="dashboard-content">
                    <div className="section-heading">
                        <div>
                            <h2>{details.title}</h2>
                            <p>{details.description}</p>
                        </div>
                    </div>

                    <section className="tasks-section">
                        <h2>{details.title}</h2>

                        <TaskList
                            tasksToDisplay={filteredTasks}
                            emptyTitle={details.emptyTitle}
                            emptyDescription={details.emptyDescription}
                        />
                    </section>
                </section>
            </main>
        </div>
    );
}

export default TaskView;
