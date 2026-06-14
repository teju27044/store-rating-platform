import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import api from '../../api/axiosInstance';

const AdminDashboard = () => {
    const [stats, setStats] = useState({
        totalUsers: 0,
        totalStores: 0,
        totalRatings: 0
    });
    const navigate = useNavigate();

    useEffect(() => {
        api.get('/admin/dashboard')
            .then(res => setStats(res.data))
            .catch(err => console.error(err));
    }, []);

    return (
        <div>
            <Navbar />
            <div style={styles.container}>
                <h2 style={styles.title}>Admin Dashboard</h2>

                {/* Stats Cards */}
                <div style={styles.cards}>
                    <div style={{...styles.card, background: '#3b82f6'}}>
                        <h3 style={styles.cardNum}>{stats.totalUsers}</h3>
                        <p style={styles.cardLabel}>Total Users</p>
                    </div>
                    <div style={{...styles.card, background: '#10b981'}}>
                        <h3 style={styles.cardNum}>{stats.totalStores}</h3>
                        <p style={styles.cardLabel}>Total Stores</p>
                    </div>
                    <div style={{...styles.card, background: '#f59e0b'}}>
                        <h3 style={styles.cardNum}>{stats.totalRatings}</h3>
                        <p style={styles.cardLabel}>Total Ratings</p>
                    </div>
                </div>

                {/* Action Buttons */}
                <div style={styles.actions}>
                    <button
                        style={{...styles.btn, background: '#3b82f6'}}
                        onClick={() => navigate('/admin/users')}>
                        👥 Manage Users
                    </button>
                    <button
                        style={{...styles.btn, background: '#10b981'}}
                        onClick={() => navigate('/admin/stores')}>
                        🏪 Manage Stores
                    </button>
                </div>
            </div>
        </div>
    );
};

const styles = {
    container: { padding: '32px', backgroundColor: '#f1f5f9', minHeight: '100vh' },
    title: { fontSize: '28px', marginBottom: '24px', color: '#1e293b' },
    cards: { display: 'flex', gap: '24px', marginBottom: '32px', flexWrap: 'wrap' },
    card: {
        padding: '24px 32px', borderRadius: '12px',
        color: 'white', minWidth: '180px', textAlign: 'center'
    },
    cardNum: { fontSize: '48px', margin: '0 0 8px', fontWeight: 'bold' },
    cardLabel: { fontSize: '16px', margin: 0, opacity: 0.9 },
    actions: { display: 'flex', gap: '16px', flexWrap: 'wrap' },
    btn: {
        padding: '14px 28px', color: 'white', border: 'none',
        borderRadius: '8px', fontSize: '16px', cursor: 'pointer'
    }
};

export default AdminDashboard;