
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import authService from '../services/authService';
import useAuth from '../hooks/useAuth';

function Login() {
    const navigate = useNavigate();
    const { setUser } = useAuth();

    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });

    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData(prev => ({
            ...prev,
            [name]: value
        }));

        setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.email.trim() || !formData.password) {
            setError('Please enter your email and password.');
            return;
        }

        setError('');
        setLoading(true);

        try {
            const response = await authService.login({
                email: formData.email.trim(),
                password: formData.password
            });

            setUser(response.data);

            navigate('/dashboard', { replace: true });
        } catch (error) {
            setError(
                error.response?.data?.message ||
                'Unable to log in. Please try again.'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-page">
            <div className="auth-glow auth-glow-one"></div>
            <div className="auth-glow auth-glow-two"></div>

            <div className="auth-card">
                <div className="auth-heading">
                    <h1>TIDORA</h1>
                    <p>Welcome back</p>
                    <span>
                        Sign in to continue organizing your day.
                    </span>
                </div>

                <form onSubmit={handleSubmit}>
                    {error && (
                        <p className="form-error" role="alert">
                            {error}
                        </p>
                    )}

                    <div className="form-group">
                        <label htmlFor="email">Email Address</label>

                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Enter your email"
                            autoComplete="email"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">Password</label>

                        <input
                            type="password"
                            id="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            placeholder="Enter your password"
                            autoComplete="current-password"
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        className="auth-submit"
                        disabled={loading}
                    >
                        {loading ? 'Signing in...' : 'Sign In'}
                    </button>
                </form>

                <p className="auth-footer">
                    Don't have an account?{' '}
                    <Link to="/signup">Create an account</Link>
                </p>
            </div>
        </div>
    );
}

export default Login;
