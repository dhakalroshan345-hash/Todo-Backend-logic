
import { NavLink, useNavigate } from 'react-router-dom';

import useAuth from '../hooks/useAuth';

function Sidebar() {
    const navigate = useNavigate();
    const { setUser, setToken } = useAuth();

    const handleLogout = () => {
        setUser(null);
        setToken(null);

        navigate('/login', { replace: true });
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

            <button
                type="button"
                className="logout-button"
                onClick={handleLogout}
            >
                Log Out
            </button>
        </aside>
    );
}

export default Sidebar;
