import { useState, useEffect } from 'react';
import Navbar from '../../components/Navbar';
import api from '../../api/axiosInstance';

const OwnerDashboard = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get('/owner/dashboard')
            .then(res => { setData(res.data); setLoading(false); })
            .catch(err => { console.error(err); setLoading(false); });
    }, []);

    if (loading) return <div><Navbar /><div style={{padding:'32px'}}>Loading...</div></div>;
    if (!data) return <div><Navbar /><div style={{padding:'32px'}}>No data found</div></div>;

    return (
        <div>
            <Navbar />
            <div style={styles.container}>
                <h2 style={styles.title}>Store Owner Dashboard</h2>

                {/* Store Info Card */}
                <div style={styles.storeCard}>
                    <h3 style={styles.storeName}>🏪 {data.store?.name}</h3>
                    <p style={styles.storeInfo}>📧 {data.store?.email}</p>
                    <p style={styles.storeInfo}>📍 {data.store?.address}</p>
                    <div style={styles.avgRating}>
                        <span style={styles.avgNum}>⭐ {data.averageRating ? data.averageRating.toFixed(1) : '0'}</span>
                        <span style={styles.avgLabel}>Average Rating</span>
                    </div>
                </div>

                {/* Ratings Table */}
                <h3 style={styles.sectionTitle}>
                    Users Who Rated Your Store ({data.raters?.length || 0})
                </h3>
                <div style={styles.tableWrap}>
                    <table style={styles.table}>
                        <thead>
                            <tr style={styles.thead}>
                                <th style={styles.th}>User Name</th>
                                <th style={styles.th}>Rating</th>
                            </tr>
                        </thead>
                        <tbody>
                            {!data.raters || data.raters.length === 0 ? (
                                <tr>
                                    <td colSpan="2" style={styles.noData}>
                                        No ratings yet
                                    </td>
                                </tr>
                            ) : (
                                data.raters.map((rater, index) => (
                                    <tr key={index} style={styles.tr}>
                                        <td style={styles.td}>{rater.name}</td>
                                        <td style={styles.td}>
                                            <span style={styles.starBadge}>
                                                {'★'.repeat(rater.userRating)}
                                                {'☆'.repeat(5 - rater.userRating)}
                                                {' '}{rater.userRating}/5
                                            </span>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

const styles = {
    container: { padding: '24px', backgroundColor: '#f1f5f9', minHeight: '100vh' },
    title: { fontSize: '24px', marginBottom: '24px', color: '#1e293b' },
    storeCard: {
        background: 'white', borderRadius: '12px', padding: '24px',
        marginBottom: '24px', boxShadow: '0 1px 4px rgba(0,0,0,0.1)'
    },
    storeName: { margin: '0 0 8px', fontSize: '22px', color: '#1e293b' },
    storeInfo: { margin: '4px 0', color: '#64748b', fontSize: '14px' },
    avgRating: {
        display: 'flex', alignItems: 'center', gap: '12px',
        marginTop: '16px', padding: '16px',
        background: '#fef9c3', borderRadius: '8px'
    },
    avgNum: { fontSize: '32px', fontWeight: 'bold', color: '#f59e0b' },
    avgLabel: { fontSize: '16px', color: '#64748b' },
    sectionTitle: { fontSize: '18px', marginBottom: '16px', color: '#1e293b' },
    tableWrap: { background: 'white', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 1px 4px rgba(0,0,0,0.1)' },
    table: { width: '100%', borderCollapse: 'collapse' },
    thead: { backgroundColor: '#1e293b' },
    th: { padding: '14px 16px', textAlign: 'left', color: 'white', fontWeight: '500' },
    tr: { borderBottom: '1px solid #f1f5f9' },
    td: { padding: '12px 16px', fontSize: '14px', color: '#334155' },
    noData: { padding: '24px', textAlign: 'center', color: '#94a3b8' },
    starBadge: { color: '#f59e0b', fontSize: '16px', fontWeight: 'bold' }
};

export default OwnerDashboard;