
import { Navigate, Outlet } from 'react-router-dom';

import useAuth from '../hooks/useAuth';

function PublicRoute() {
    const { token } = useAuth();

    if (token) {
        return <Navigate to="/dashboard" replace />;
    }

    return <Outlet />;
}

export default PublicRoute;
