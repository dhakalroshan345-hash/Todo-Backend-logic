
function EmptyState({ title, description }) {
    return (
        <div className="empty-state" role="status">
            <div className="empty-state-icon" aria-hidden="true">
                <svg
                    viewBox="0 0 24 24"
                    width="42"
                    height="42"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                    <rect x="4" y="3" width="16" height="18" rx="2" />
                    <path d="M8 8h8" />
                    <path d="M8 12h8" />
                    <path d="M8 16h4" />
                </svg>
            </div>

            <h3>{title}</h3>

            <p>{description}</p>
        </div>
    );
}

export default EmptyState;
