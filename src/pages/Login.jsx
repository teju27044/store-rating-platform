import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api/axiosInstance';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            const res = await api.post('/auth/login', { email, password });
            login(res.data.token);
            const role = res.data.role;
            if (role === 'ADMIN') navigate('/admin/dashboard');
            else if (role === 'STORE_OWNER') navigate('/owner/dashboard');
            else navigate('/stores');
        } catch (err) {
            setError('Invalid email or password');
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <h2 style={styles.title}>🏪 Store Rating</h2>
                <h3 style={styles.subtitle}>Login</h3>
                {error && <p style={styles.error}>{error}</p>}
                <form onSubmit={handleSubmit}>
                    <div style={styles.field}>
                        <label>Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                            style={styles.input}
                            required
                        />
                    </div>
                    <div style={styles.field}>
                        <label>Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                            style={styles.input}
                            required
                        />
                    </div>
                    <button type="submit" style={styles.btn}>
                        Login
                    </button>
                </form>
                <p style={styles.link}>
                    Don't have an account? <a href="/signup">Sign Up</a>
                </p>
            </div>
        </div>
    );
};

const styles = {
    container: {
        display: 'flex', justifyContent: 'center',
        alignItems: 'center', minHeight: '100vh',
        backgroundColor: '#f1f5f9'
    },
    card: {
        background: 'white', padding: '40px',
        borderRadius: '12px', width: '380px',
        boxShadow: '0 4px 20px rgba(0,0,0,0.1)'
    },
    title: { textAlign: 'center', margin: '0 0 4px', color: '#1e293b' },
    subtitle: { textAlign: 'center', margin: '0 0 24px', color: '#64748b' },
    field: {
        marginBottom: '16px',
        display: 'flex', flexDirection: 'column', gap: '6px'
    },
    input: {
        padding: '10px', borderRadius: '6px',
        border: '1px solid #cbd5e1', fontSize: '14px'
    },
    btn: {
        width: '100%', padding: '12px',
        background: '#3b82f6', color: 'white',
        border: 'none', borderRadius: '6px',
        fontSize: '16px', cursor: 'pointer', marginTop: '8px'
    },
    error: { color: '#ef4444', marginBottom: '12px', textAlign: 'center' },
    link: { textAlign: 'center', marginTop: '16px', color: '#64748b' }
};

export default Login;