
import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';

import useAuth from '../hooks/useAuth';

function Sidebar() {
    const navigate = useNavigate();
    const { logout } = useAuth();

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleLogout = async () => {
        setLoading(true);
        setError('');

        try {
            await logout();
            navigate('/login', { replace: true });
        } catch {
            setError('Unable to log out. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const navItems = [
        { label: 'My Day', path: '/dashboard' },
        { label: 'All Tasks', path: '/dashboard/all' },
        { label: 'Upcoming', path: '/dashboard/upcoming' },
        { label: 'Overdue', path: '/dashboard/overdue' },
        { label: 'Completed', path: '/dashboard/completed' }
    ];

    return (
        <aside className="sidebar">
            <div className="sidebar-brand">
                <h2>TIDORA</h2>
                <p>Organize your day.</p>
            </div>

            <nav className="sidebar-nav">
                {navItems.map(item => (
                    <NavLink
                        key={item.label}
                        to={item.path}
                        end={item.path === '/dashboard'}
                        className={({ isActive }) =>
                            isActive ? 'nav-link active' : 'nav-link'
                        }
                    >
                        {item.label}
                    </NavLink>
                ))}
            </nav>

            {error && (
                <p className="form-error" role="alert">
                    {error}
                </p>
            )}

            <button
                type="button"
                className="logout-button"
                onClick={handleLogout}
                disabled={loading}
            >
                {loading ? 'Logging out...' : 'Log Out'}
            </button>
        </aside>
    );
}

export default Sidebar;
