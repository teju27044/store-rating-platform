import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axiosInstance';

const Signup = () => {
    const [form, setForm] = useState({
        name: '', email: '', address: '', password: ''
    });
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(''); setSuccess('');

        if (form.name.length < 20 || form.name.length > 60) {
            setError('Name must be 20-60 characters'); return;
        }
        if (form.address.length > 400) {
            setError('Address max 400 characters'); return;
        }
        const passRegex = /^(?=.*[A-Z])(?=.*[!@#$%^&*]).{8,16}$/;
        if (!passRegex.test(form.password)) {
            setError('Password: 8-16 chars, one uppercase, one special character'); return;
        }

        try {
            await api.post('/auth/signup', form);
            setSuccess('Account created! Redirecting to login...');
            setTimeout(() => navigate('/login'), 2000);
        } catch (err) {
            setError(err.response?.data || 'Signup failed');
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <h2 style={styles.title}>🏪 Store Rating</h2>
                <h3 style={styles.subtitle}>Create Account</h3>

                {error && <p style={styles.error}>{error}</p>}
                {success && <p style={styles.success}>{success}</p>}

                <form onSubmit={handleSubmit}>
                    <div style={styles.field}>
                        <label>Full Name (20-60 characters)</label>
                        <input
                            style={styles.input}
                            value={form.name}
                            onChange={e => setForm({...form, name: e.target.value})}
                            minLength={20} maxLength={60} required
                            placeholder="Enter your full name"
                        />
                        <small style={styles.hint}>{form.name.length}/60 characters</small>
                    </div>

                    <div style={styles.field}>
                        <label>Email</label>
                        <input
                            type="email" style={styles.input}
                            value={form.email}
                            onChange={e => setForm({...form, email: e.target.value})}
                            required
                            placeholder="Enter your email"
                        />
                    </div>

                    <div style={styles.field}>
                        <label>Address (max 400 characters)</label>
                        <textarea
                            style={{...styles.input, resize: 'vertical', minHeight: '80px'}}
                            value={form.address}
                            onChange={e => setForm({...form, address: e.target.value})}
                            maxLength={400}
                            placeholder="Enter your address"
                        />
                        <small style={styles.hint}>{form.address.length}/400 characters</small>
                    </div>

                    <div style={styles.field}>
                        <label>Password</label>
                        <input
                            type="password" style={styles.input}
                            value={form.password}
                            onChange={e => setForm({...form, password: e.target.value})}
                            minLength={8} maxLength={16} required
                            placeholder="8-16 chars, uppercase + special char"
                        />
                        <small style={styles.hint}>
                            Must include uppercase letter and special character (!@#$%^&*)
                        </small>
                    </div>

                    <button type="submit" style={styles.btn}>
                        Create Account
                    </button>
                </form>

                <p style={styles.link}>
                    Already have an account?{' '}
                    <span onClick={() => navigate('/login')} style={styles.linkText}>
                        Login
                    </span>
                </p>
            </div>
        </div>
    );
};

const styles = {
    container: {
        display: 'flex', justifyContent: 'center',
        alignItems: 'center', minHeight: '100vh',
        backgroundColor: '#f1f5f9', padding: '20px'
    },
    card: {
        background: 'white', padding: '40px',
        borderRadius: '12px', width: '100%', maxWidth: '480px',
        boxShadow: '0 4px 20px rgba(0,0,0,0.1)'
    },
    title: { textAlign: 'center', margin: '0 0 4px', color: '#1e293b' },
    subtitle: { textAlign: 'center', margin: '0 0 24px', color: '#64748b' },
    field: { marginBottom: '16px', display: 'flex', flexDirection: 'column', gap: '6px' },
    input: {
        padding: '10px', borderRadius: '6px',
        border: '1px solid #cbd5e1', fontSize: '14px',
        fontFamily: 'inherit'
    },
    hint: { color: '#94a3b8', fontSize: '12px' },
    btn: {
        width: '100%', padding: '12px',
        background: '#3b82f6', color: 'white',
        border: 'none', borderRadius: '6px',
        fontSize: '16px', cursor: 'pointer', marginTop: '8px'
    },
    error: { color: '#ef4444', background: '#fef2f2', padding: '10px', borderRadius: '6px', marginBottom: '12px' },
    success: { color: '#10b981', background: '#f0fdf4', padding: '10px', borderRadius: '6px', marginBottom: '12px' },
    link: { textAlign: 'center', marginTop: '16px', color: '#64748b' },
    linkText: { color: '#3b82f6', cursor: 'pointer', textDecoration: 'underline' }
};

export default Signup;