
function TaskSkeleton() {
    return (
        <div
            className="task-skeleton-list"
            aria-label="Loading tasks"
            aria-busy="true"
            role="status"
        >
            <span className="sr-only">Loading tasks...</span>

            {[1, 2, 3].map(item => (
                <div className="task-skeleton" key={item}>
                    <div className="skeleton-left">
                        <div className="skeleton-circle"></div>

                        <div className="skeleton-content">
                            <div className="skeleton-title"></div>
                            <div className="skeleton-description"></div>
                        </div>
                    </div>

                    <div className="skeleton-button"></div>
                </div>
            ))}
        </div>
    );
}

export default TaskSkeleton;
