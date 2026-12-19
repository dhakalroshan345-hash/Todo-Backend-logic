
import useAuth from '../hooks/useAuth';

function Topbar() {
    const { user } = useAuth();

    return (
        <header className="topbar">
            <div className="topbar-heading">
                <p className="topbar-label">YOUR WORKSPACE</p>
                <h1>Good to see you, {user?.name || 'there'}!</h1>
                <p>Make today productive, one task at a time.</p>
            </div>

            <div className="topbar-profile">
                <div className="profile-avatar">
                    {user?.name?.charAt(0).toUpperCase() || 'U'}
                </div>

                <span>{user?.name || 'User'}</span>
            </div>
        </header>
    );
}

export default Topbar;
