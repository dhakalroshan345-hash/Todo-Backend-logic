
import { createContext, useState } from 'react';

import { setAuthToken } from '../services/api';

const AuthContext = createContext();

function getStoredUser() {
    try {
        const user = sessionStorage.getItem('user');
        return user ? JSON.parse(user) : null;
    } catch {
        sessionStorage.removeItem('user');
        return null;
    }
}

function getStoredToken() {
    const token = sessionStorage.getItem('token');

    if (token) {
        setAuthToken(token);
    }

    return token;
}

export function AuthProvider({ children }) {
    const [user, setUserState] = useState(getStoredUser);
    const [token, setTokenState] = useState(getStoredToken);

    const setUser = (userData) => {
        setUserState(userData);

        if (userData) {
            sessionStorage.setItem('user', JSON.stringify(userData));
        } else {
            sessionStorage.removeItem('user');
        }
    };

    const setToken = (tokenValue) => {
        setTokenState(tokenValue);
        setAuthToken(tokenValue);

        if (tokenValue) {
            sessionStorage.setItem('token', tokenValue);
        } else {
            sessionStorage.removeItem('token');
        }
    };

    const value = {
        user,
        token,
        setUser,
        setToken
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}

export default AuthContext;
