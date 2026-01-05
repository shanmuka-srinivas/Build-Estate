import { useState } from 'react';
import { useRouter } from 'next/router';
import { authAPI } from '@/services/api';
import styles from '@/styles/Login.module.css';

export default function AdminLogin() {
    const router = useRouter();
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const data = await authAPI.login(username, password);
            localStorage.setItem('token', data.access_token);

            const user = await authAPI.getCurrentUser();
            localStorage.setItem('user', JSON.stringify(user));

            router.push('/admin/dashboard');
        } catch (err: any) {
            setError(err.response?.data?.detail || 'Login failed. Please check your credentials.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={styles.loginContainer}>
            <div className={styles.loginBox}>
                <div className={styles.loginHeader}>
                    <h1>🏘️ Admin Login</h1>
                    <p>Access your dashboard</p>
                </div>

                {error && (
                    <div className="alert alert-error">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label className="form-label">Username</label>
                        <input
                            type="text"
                            className="form-input"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            placeholder="Enter username"
                            required
                            disabled={loading}
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Password</label>
                        <input
                            type="password"
                            className="form-input"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter password"
                            required
                            disabled={loading}
                        />
                    </div>

                    <button type="submit" className="btn btn-primary" disabled={loading} style={{ width: '100%' }}>
                        {loading ? 'Logging in...' : 'Login'}
                    </button>
                </form>

                <div className={styles.loginFooter}>
                    <p>Default Credentials:</p>
                    <ul>
                        <li><strong>Admin:</strong> admin / admin123</li>
                        <li><strong>Staff:</strong> staff / staff123</li>
                    </ul>
                </div>

                <div style={{ marginTop: '1.5rem', textAlign: 'center' }}>
                    <a href="/" className="btn btn-secondary" style={{ display: 'inline-block' }}>
                        ← Back to Home
                    </a>
                </div>
            </div>
        </div>
    );
}
