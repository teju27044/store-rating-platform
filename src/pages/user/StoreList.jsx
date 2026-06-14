import { useState, useEffect } from 'react';
import Navbar from '../../components/Navbar';
import api from '../../api/axiosInstance';

const UserStores = () => {
    const [stores, setStores] = useState([]);
    const [filters, setFilters] = useState({ name: '', address: '' });
    const [ratingInput, setRatingInput] = useState({});
    const [message, setMessage] = useState('');

    useEffect(() => { fetchStores(); }, [filters]);

    const fetchStores = async () => {
        try {
            const params = {};
            if (filters.name) params.name = filters.name;
            if (filters.address) params.address = filters.address;
            const res = await api.get('/stores', { params });
            setStores(res.data);
        } catch (err) { console.error(err); }
    };

    const handleSubmitRating = async (storeId, isUpdate) => {
        const rating = ratingInput[storeId];
        if (!rating || rating < 1 || rating > 5) {
            setMessage('Please select rating between 1-5'); return;
        }
        try {
            if (isUpdate) {
                await api.put(`/ratings?storeId=${storeId}&rating=${rating}`);
            } else {
                await api.post(`/ratings?storeId=${storeId}&rating=${rating}`);
            }
            setMessage('Rating saved successfully!');
            fetchStores();
            setRatingInput({...ratingInput, [storeId]: ''});
        } catch (err) {
            setMessage(err.response?.data || 'Error saving rating');
        }
    };

    const StarDisplay = ({ rating }) => {
        return (
            <span>
                {[1,2,3,4,5].map(s => (
                    <span key={s} style={{ color: s <= rating ? '#f59e0b' : '#d1d5db', fontSize: '18px' }}>★</span>
                ))}
                <span style={{ marginLeft: '6px', fontSize: '13px', color: '#64748b' }}>
                    {rating ? `(${rating})` : ''}
                </span>
            </span>
        );
    };

    return (
        <div>
            <Navbar />
            <div style={styles.container}>
                <h2 style={styles.title}>All Stores</h2>

                {message && (
                    <p style={message.includes('success') ? styles.success : styles.error}>
                        {message}
                    </p>
                )}

                {/* Filters */}
                <div style={styles.filterBar}>
                    <input placeholder="Search by name..."
                        style={styles.filterInput}
                        value={filters.name}
                        onChange={e => setFilters({...filters, name: e.target.value})}
                    />
                    <input placeholder="Search by address..."
                        style={styles.filterInput}
                        value={filters.address}
                        onChange={e => setFilters({...filters, address: e.target.value})}
                    />
                    <button onClick={() => setFilters({ name: '', address: '' })}
                        style={styles.clearBtn}>Clear</button>
                </div>

                {/* Store Cards */}
                <div style={styles.grid}>
                    {stores.length === 0 ? (
                        <p style={{ color: '#94a3b8' }}>No stores found</p>
                    ) : (
                        stores.map(store => (
                            <div key={store.id} style={styles.card}>
                                <h3 style={styles.storeName}>{store.name}</h3>
                                <p style={styles.storeInfo}>📧 {store.email}</p>
                                <p style={styles.storeInfo}>📍 {store.address}</p>

                                <div style={styles.ratingRow}>
                                    <span style={styles.label}>Overall Rating:</span>
                                    <StarDisplay rating={Math.round(store.averageRating || 0)} />
                                    <span style={styles.avgNum}>
                                        {store.averageRating ? store.averageRating.toFixed(1) : 'No ratings'}
                                    </span>
                                </div>

                                <div style={styles.ratingRow}>
                                    <span style={styles.label}>Your Rating:</span>
                                    {store.userRating ? (
                                        <StarDisplay rating={store.userRating} />
                                    ) : (
                                        <span style={styles.noRating}>Not rated yet</span>
                                    )}
                                </div>

                                {/* Rating Input */}
                                <div style={styles.rateSection}>
                                    <div style={styles.starPicker}>
                                        {[1,2,3,4,5].map(s => (
                                            <span
                                                key={s}
                                                onClick={() => setRatingInput({...ratingInput, [store.id]: s})}
                                                style={{
                                                    fontSize: '28px', cursor: 'pointer',
                                                    color: s <= (ratingInput[store.id] || 0) ? '#f59e0b' : '#d1d5db'
                                                }}>★</span>
                                        ))}
                                    </div>
                                    <button
                                        onClick={() => handleSubmitRating(store.id, !!store.userRating)}
                                        style={styles.rateBtn}
                                        disabled={!ratingInput[store.id]}>
                                        {store.userRating ? '✏️ Update Rating' : '⭐ Submit Rating'}
                                    </button>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
};

const styles = {
    container: { padding: '24px', backgroundColor: '#f1f5f9', minHeight: '100vh' },
    title: { fontSize: '24px', marginBottom: '20px', color: '#1e293b' },
    filterBar: { display: 'flex', gap: '12px', marginBottom: '24px', flexWrap: 'wrap' },
    filterInput: { padding: '8px 12px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '14px', minWidth: '200px' },
    clearBtn: { padding: '8px 16px', background: '#64748b', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' },
    grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '20px' },
    card: { background: 'white', borderRadius: '12px', padding: '20px', boxShadow: '0 1px 4px rgba(0,0,0,0.1)' },
    storeName: { margin: '0 0 8px', fontSize: '18px', color: '#1e293b' },
    storeInfo: { margin: '4px 0', fontSize: '13px', color: '#64748b' },
    ratingRow: { display: 'flex', alignItems: 'center', gap: '8px', margin: '10px 0' },
    label: { fontSize: '13px', color: '#64748b', minWidth: '110px' },
    avgNum: { fontSize: '13px', fontWeight: 'bold', color: '#1e293b' },
    noRating: { fontSize: '13px', color: '#94a3b8', fontStyle: 'italic' },
    rateSection: { marginTop: '16px', borderTop: '1px solid #f1f5f9', paddingTop: '16px' },
    starPicker: { display: 'flex', gap: '4px', marginBottom: '10px' },
    rateBtn: {
        width: '100%', padding: '8px',
        background: '#3b82f6', color: 'white',
        border: 'none', borderRadius: '6px',
        cursor: 'pointer', fontSize: '14px'
    },
    error: { color: '#ef4444', background: '#fef2f2', padding: '10px', borderRadius: '6px', marginBottom: '12px' },
    success: { color: '#10b981', background: '#f0fdf4', padding: '10px', borderRadius: '6px', marginBottom: '12px' },
};

export default UserStores;