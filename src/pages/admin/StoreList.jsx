import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import api from '../../api/axiosInstance';

const AdminStores = () => {
    const [stores, setStores] = useState([]);
    const [filters, setFilters] = useState({ name: '', address: '' });
    const [sortField, setSortField] = useState('name');
    const [sortDir, setSortDir] = useState('asc');
    const [showAddForm, setShowAddForm] = useState(false);
    const [newStore, setNewStore] = useState({ name: '', email: '', address: '' });
    const [ownerId, setOwnerId] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const navigate = useNavigate();

    useEffect(() => { fetchStores(); }, [filters]);

    const fetchStores = async () => {
        try {
            const params = {};
            if (filters.name) params.name = filters.name;
            if (filters.address) params.address = filters.address;
            const res = await api.get('/admin/stores', { params });
            setStores(res.data);
        } catch (err) { console.error(err); }
    };

    const handleSort = (field) => {
        const dir = sortField === field && sortDir === 'asc' ? 'desc' : 'asc';
        setSortField(field);
        setSortDir(dir);
        const sorted = [...stores].sort((a, b) => {
            if (a[field] < b[field]) return dir === 'asc' ? -1 : 1;
            if (a[field] > b[field]) return dir === 'asc' ? 1 : -1;
            return 0;
        });
        setStores(sorted);
    };

    const handleAddStore = async (e) => {
        e.preventDefault();
        setError(''); setSuccess('');
        try {
            const params = ownerId ? { ownerId } : {};
            await api.post('/admin/stores', newStore, { params });
            setSuccess('Store added successfully!');
            setNewStore({ name: '', email: '', address: '' });
            setOwnerId('');
            setShowAddForm(false);
            fetchStores();
        } catch (err) {
            setError(err.response?.data || 'Error adding store');
        }
    };

    const sortIcon = (field) => {
        if (sortField !== field) return ' ↕';
        return sortDir === 'asc' ? ' ↑' : ' ↓';
    };

    return (
        <div>
            <Navbar />
            <div style={styles.container}>

                {/* Header */}
                <div style={styles.header}>
                    <div>
                        <button onClick={() => navigate('/admin/dashboard')} style={styles.backBtn}>
                            ← Back
                        </button>
                        <h2 style={styles.title}>Store Management</h2>
                    </div>
                    <button onClick={() => setShowAddForm(!showAddForm)} style={styles.addBtn}>
                        + Add Store
                    </button>
                </div>

                {/* Messages */}
                {error && <p style={styles.error}>{error}</p>}
                {success && <p style={styles.success}>{success}</p>}

                {/* Add Store Form */}
                {showAddForm && (
                    <div style={styles.formCard}>
                        <h3 style={{ marginTop: 0 }}>Add New Store</h3>
                        <form onSubmit={handleAddStore}>
                            <div style={styles.formGrid}>
                                <div style={styles.field}>
                                    <label>Store Name (max 60 chars)</label>
                                    <input
                                        style={styles.input}
                                        value={newStore.name}
                                        onChange={e => setNewStore({...newStore, name: e.target.value})}
                                        maxLength={60} required
                                    />
                                </div>
                                <div style={styles.field}>
                                    <label>Store Email</label>
                                    <input
                                        type="email" style={styles.input}
                                        value={newStore.email}
                                        onChange={e => setNewStore({...newStore, email: e.target.value})}
                                        required
                                    />
                                </div>
                                <div style={styles.field}>
                                    <label>Address (max 400 chars)</label>
                                    <input
                                        style={styles.input}
                                        value={newStore.address}
                                        onChange={e => setNewStore({...newStore, address: e.target.value})}
                                        maxLength={400}
                                    />
                                </div>
                                <div style={styles.field}>
                                    <label>Owner ID (optional)</label>
                                    <input
                                        style={styles.input}
                                        value={ownerId}
                                        onChange={e => setOwnerId(e.target.value)}
                                        placeholder="Enter owner user ID"
                                    />
                                </div>
                            </div>
                            <div style={{ display: 'flex', gap: '12px', marginTop: '16px' }}>
                                <button type="submit" style={styles.addBtn}>Save Store</button>
                                <button type="button"
                                    onClick={() => setShowAddForm(false)}
                                    style={{...styles.addBtn, background: '#64748b'}}>
                                    Cancel
                                </button>
                            </div>
                        </form>
                    </div>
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
                        style={{...styles.addBtn, background: '#64748b'}}>
                        Clear
                    </button>
                </div>

                {/* Table */}
                <div style={styles.tableWrap}>
                    <table style={styles.table}>
                        <thead>
                            <tr style={styles.thead}>
                                <th style={styles.th} onClick={() => handleSort('name')}>
                                    Name {sortIcon('name')}
                                </th>
                                <th style={styles.th} onClick={() => handleSort('email')}>
                                    Email {sortIcon('email')}
                                </th>
                                <th style={styles.th} onClick={() => handleSort('address')}>
                                    Address {sortIcon('address')}
                                </th>
                                <th style={styles.th}>
                                    Rating
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {stores.length === 0 ? (
                                <tr><td colSpan="4" style={styles.noData}>No stores found</td></tr>
                            ) : (
                                stores.map(store => (
                                    <tr key={store.id} style={styles.tr}>
                                        <td style={styles.td}>{store.name}</td>
                                        <td style={styles.td}>{store.email}</td>
                                        <td style={styles.td}>{store.address}</td>
                                        <td style={styles.td}>
                                            <span style={styles.rating}>
                                                ⭐ {store.averageRating || 'No ratings'}
                                            </span>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                <p style={styles.count}>Total: {stores.length} stores</p>
            </div>
        </div>
    );
};

const styles = {
    container: { padding: '24px', backgroundColor: '#f1f5f9', minHeight: '100vh' },
    header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' },
    title: { margin: '8px 0 0', fontSize: '24px', color: '#1e293b' },
    backBtn: { background: 'none', border: 'none', color: '#3b82f6', cursor: 'pointer', fontSize: '14px', padding: 0 },
    addBtn: { padding: '10px 20px', background: '#3b82f6', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '14px' },
    filterBar: { display: 'flex', gap: '12px', marginBottom: '20px', flexWrap: 'wrap' },
    filterInput: { padding: '8px 12px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '14px', minWidth: '200px' },
    tableWrap: { background: 'white', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 1px 4px rgba(0,0,0,0.1)' },
    table: { width: '100%', borderCollapse: 'collapse' },
    thead: { backgroundColor: '#1e293b' },
    th: { padding: '14px 16px', textAlign: 'left', color: 'white', cursor: 'pointer', fontWeight: '500', userSelect: 'none' },
    tr: { borderBottom: '1px solid #f1f5f9' },
    td: { padding: '12px 16px', fontSize: '14px', color: '#334155' },
    noData: { padding: '24px', textAlign: 'center', color: '#94a3b8' },
    count: { marginTop: '12px', color: '#64748b', fontSize: '14px' },
    error: { color: '#ef4444', background: '#fef2f2', padding: '10px', borderRadius: '6px', marginBottom: '12px' },
    success: { color: '#10b981', background: '#f0fdf4', padding: '10px', borderRadius: '6px', marginBottom: '12px' },
    formCard: { background: 'white', padding: '24px', borderRadius: '12px', marginBottom: '24px', boxShadow: '0 1px 4px rgba(0,0,0,0.1)' },
    formGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' },
    field: { display: 'flex', flexDirection: 'column', gap: '6px' },
    input: { padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '14px' },
    rating: { background: '#fef9c3', padding: '2px 8px', borderRadius: '8px', fontSize: '13px' },
};

export default AdminStores;