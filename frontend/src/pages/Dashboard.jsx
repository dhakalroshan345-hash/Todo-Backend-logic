
import { useEffect } from 'react';

import Sidebar from '../components/Sidebar';
import Topbar from '../components/Topbar';
import TaskStats from '../components/TaskStats';
import TaskForm from '../components/TaskForm';
import TaskList from '../components/TaskList';

import useTasks from '../hooks/useTasks';
import useTaskFilter from '../hooks/useTaskFilter';

function Dashboard() {
    const { fetchTasks } = useTasks();

    const todayTasks = useTaskFilter('today');

    useEffect(() => {
        fetchTasks();
    }, [fetchTasks]);

    return (
        <div className="dashboard-layout">
            <Sidebar />

            <main className="dashboard-main">
                <Topbar />

                <section className="dashboard-content">
                    <div className="section-heading">
                        <div>
                            <h2>My Day</h2>
                            <p>
                                Focus on what needs your attention today.
                            </p>
                        </div>
                    </div>

                    <TaskStats />

                    <TaskForm />

                    <section className="tasks-section">
                        <h2>Today's Tasks</h2>

                        <TaskList
                            tasksToDisplay={todayTasks}
                            emptyTitle="Your day is clear!"
                            emptyDescription="You have no overdue or due-today tasks. Enjoy your progress or add a new task."
                        />
                    </section>
                </section>
            </main>
        </div>
    );
}

export default Dashboard;
