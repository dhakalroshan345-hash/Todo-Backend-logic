
import { useMemo } from 'react';

import useTasks from './useTasks';

function getLocalDateString(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
}

function useTaskFilter(filterType = 'all') {
    const { tasks } = useTasks();

    const filteredTasks = useMemo(() => {
        const today = getLocalDateString(new Date());

        return tasks.filter(task => {
            if (filterType === 'all') {
                return true;
            }

            if (filterType === 'completed') {
                return task.isCompleted;
            }

            if (filterType === 'pending') {
                return !task.isCompleted;
            }

            if (!task.dueDate || task.isCompleted) {
                return false;
            }

            const dueDate = getLocalDateString(
                new Date(task.dueDate)
            );

            if (filterType === 'today') {
                return dueDate <= today;
            }

            if (filterType === 'upcoming') {
                return dueDate > today;
            }

            if (filterType === 'overdue') {
                return dueDate < today;
            }

            return true;
        });
    }, [tasks, filterType]);

    return filteredTasks;
}

export default useTaskFilter;
