import { Navigate, Outlet } from 'react-router-dom';

import useAuth from '../hooks/useAuth';

function PublicRoute() {
    const { user, loading } = useAuth();

    if (loading) {
        return (
            <div className="auth-loading">
                <p>Checking authentication...</p>
            </div>
        );
    }

    if (user) {
        return <Navigate to="/dashboard" replace />;
    }

    return <Outlet />;
}

export default PublicRoute;