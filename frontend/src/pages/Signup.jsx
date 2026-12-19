
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import authService from '../services/authService';
import useAuth from '../hooks/useAuth';

function Signup() {
    const navigate = useNavigate();

    const { setUser, setToken } = useAuth();

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: ''
    });

    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError('');
        setLoading(true);

        try {
            const response = await authService.register(formData);

            setUser(response.data);
            setToken(response.token);

            navigate('/dashboard');
        } catch (error) {
            setError(
                error.response?.data?.message ||
                'Unable to create your account. Please try again.'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="signup-page">
            <div className="auth-glow auth-glow-one"></div>
            <div className="auth-glow auth-glow-two"></div>

            <div className="auth-card">
                <div className="auth-heading">
                    <h1>TIDORA</h1>
                    <p>Create your account</p>
                    <span>Start organizing your work with TIDORA.</span>
                </div>

                <form onSubmit={handleSubmit}>
                    {error && (
                        <p className="form-error">{error}</p>
                    )}

                    <div className="form-group">
                        <label htmlFor="name">Full Name</label>

                        <input
                            type="text"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Enter your name"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="email">Email Address</label>

                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Enter your email"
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
                            placeholder="Create a password"
                            minLength="8"
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        className="auth-submit"
                        disabled={loading}
                    >
                        {loading ? 'Creating account...' : 'Create Account'}
                    </button>
                </form>

                <p className="auth-footer">
                    Already have an account?{' '}
                    <Link to="/login">Sign in</Link>
                </p>
            </div>
        </div>
    );
}

export default Signup;
