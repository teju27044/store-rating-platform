import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import api from '../api/axiosInstance';

const UpdatePassword = () => {
    const [form, setForm] = useState({ oldPassword: '', newPassword: '' });
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(''); setSuccess('');
        const passRegex = /^(?=.*[A-Z])(?=.*[!@#$%^&*]).{8,16}$/;
        if (!passRegex.test(form.newPassword)) {
            setError('Password: 8-16 chars, one uppercase, one special character'); return;
        }
        try {
            await api.put('/users/password', form);
            setSuccess('Password updated successfully!');
            setTimeout(() => navigate(-1), 2000);
        } catch (err) {
            setError(err.response?.data || 'Error updating password');
        }
    };

    return (
        <div>
            <Navbar />
            <div style={styles.container}>
                <div style={styles.card}>
                    <h2 style={styles.title}>Update Password</h2>
                    {error && <p style={styles.error}>{error}</p>}
                    {success && <p style={styles.success}>{success}</p>}
                    <form onSubmit={handleSubmit}>
                        <div style={styles.field}>
                            <label>Current Password</label>
                            <input type="password" style={styles.input}
                                value={form.oldPassword}
                                onChange={e => setForm({...form, oldPassword: e.target.value})}
                                required />
                        </div>
                        <div style={styles.field}>
                            <label>New Password</label>
                            <input type="password" style={styles.input}
                                value={form.newPassword}
                                onChange={e => setForm({...form, newPassword: e.target.value})}
                                minLength={8} maxLength={16} required />
                            <small style={{ color: '#94a3b8', fontSize: '12px' }}>
                                8-16 chars, one uppercase, one special character
                            </small>
                        </div>
                        <button type="submit" style={styles.btn}>Update Password</button>
                        <button type="button"
                            onClick={() => navigate(-1)}
                            style={{...styles.btn, background: '#64748b', marginTop: '8px'}}>
                            Cancel
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

const styles = {
    container: { display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '90vh', backgroundColor: '#f1f5f9' },
    card: { background: 'white', padding: '40px', borderRadius: '12px', width: '400px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' },
    title: { margin: '0 0 24px', color: '#1e293b' },
    field: { marginBottom: '16px', display: 'flex', flexDirection: 'column', gap: '6px' },
    input: { padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '14px' },
    btn: { width: '100%', padding: '12px', background: '#3b82f6', color: 'white', border: 'none', borderRadius: '6px', fontSize: '16px', cursor: 'pointer', display: 'block' },
    error: { color: '#ef4444', background: '#fef2f2', padding: '10px', borderRadius: '6px', marginBottom: '12px' },
    success: { color: '#10b981', background: '#f0fdf4', padding: '10px', borderRadius: '6px', marginBottom: '12px' },
};

export default UpdatePassword;