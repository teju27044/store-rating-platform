import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import api from '../../api/axiosInstance';

const AdminUsers = () => {
    const [users, setUsers] = useState([]);
    const [filters, setFilters] = useState({ name: '', email: '', address: '', role: '' });
    const [sortField, setSortField] = useState('name');
    const [sortDir, setSortDir] = useState('asc');
    const [showAddForm, setShowAddForm] = useState(false);
    const [newUser, setNewUser] = useState({ name: '', email: '', password: '', address: '', role: 'USER' });
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        fetchUsers();
    }, [filters]);

    const fetchUsers = async () => {
        try {
            const params = {};
            if (filters.name) params.name = filters.name;
            if (filters.email) params.email = filters.email;
            if (filters.address) params.address = filters.address;
            if (filters.role) params.role = filters.role;
            const res = await api.get('/admin/users', { params });
            setUsers(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleSort = (field) => {
        const dir = sortField === field && sortDir === 'asc' ? 'desc' : 'asc';
        setSortField(field);
        setSortDir(dir);
        const sorted = [...users].sort((a, b) => {
            if (a[field] < b[field]) return dir === 'asc' ? -1 : 1;
            if (a[field] > b[field]) return dir === 'asc' ? 1 : -1;
            return 0;
        });
        setUsers(sorted);
    };

    const handleAddUser = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');
        try {
            await api.post(`/admin/users?role=${newUser.role}`, newUser);
            setSuccess('User added successfully!');
            setNewUser({ name: '', email: '', password: '', address: '', role: 'USER' });
            setShowAddForm(false);
            fetchUsers();
        } catch (err) {
            setError(err.response?.data || 'Error adding user');
        }
    };

    const getRoleBadge = (role) => {
        const colors = { ADMIN: '#ef4444', USER: '#3b82f6', STORE_OWNER: '#10b981' };
        return (
            <span style={{
                background: colors[role] || '#gray',
                color: 'white', padding: '2px 10px',
                borderRadius: '12px', fontSize: '12px'
            }}>{role}</span>
        );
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
                        <h2 style={styles.title}>User Management</h2>
                    </div>
                    <button onClick={() => setShowAddForm(!showAddForm)} style={styles.addBtn}>
                        + Add User
                    </button>
                </div>

                {/* Messages */}
                {error && <p style={styles.error}>{error}</p>}
                {success && <p style={styles.success}>{success}</p>}

                {/* Add User Form */}
                {showAddForm && (
                    <div style={styles.formCard}>
                        <h3 style={{ marginTop: 0 }}>Add New User</h3>
                        <form onSubmit={handleAddUser}>
                            <div style={styles.formGrid}>
                                <div style={styles.field}>
                                    <label>Name (20-60 chars)</label>
                                    <input
                                        style={styles.input}
                                        value={newUser.name}
                                        onChange={e => setNewUser({...newUser, name: e.target.value})}
                                        minLength={20} maxLength={60} required
                                    />
                                </div>
                                <div style={styles.field}>
                                    <label>Email</label>
                                    <input
                                        type="email" style={styles.input}
                                        value={newUser.email}
                                        onChange={e => setNewUser({...newUser, email: e.target.value})}
                                        required
                                    />
                                </div>
                                <div style={styles.field}>
                                    <label>Password</label>
                                    <input
                                        type="password" style={styles.input}
                                        value={newUser.password}
                                        onChange={e => setNewUser({...newUser, password: e.target.value})}
                                        minLength={8} maxLength={16} required
                                    />
                                </div>
                                <div style={styles.field}>
                                    <label>Address (max 400 chars)</label>
                                    <input
                                        style={styles.input}
                                        value={newUser.address}
                                        onChange={e => setNewUser({...newUser, address: e.target.value})}
                                        maxLength={400}
                                    />
                                </div>
                                <div style={styles.field}>
                                    <label>Role</label>
                                    <select
                                        style={styles.input}
                                        value={newUser.role}
                                        onChange={e => setNewUser({...newUser, role: e.target.value})}>
                                        <option value="USER">Normal User</option>
                                        <option value="ADMIN">Admin</option>
                                        <option value="STORE_OWNER">Store Owner</option>
                                    </select>
                                </div>
                            </div>
                            <div style={{ display: 'flex', gap: '12px', marginTop: '16px' }}>
                                <button type="submit" style={styles.addBtn}>Save User</button>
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
                    <input placeholder="Search by email..."
                        style={styles.filterInput}
                        value={filters.email}
                        onChange={e => setFilters({...filters, email: e.target.value})}
                    />
                    <input placeholder="Search by address..."
                        style={styles.filterInput}
                        value={filters.address}
                        onChange={e => setFilters({...filters, address: e.target.value})}
                    />
                    <select style={styles.filterInput}
                        value={filters.role}
                        onChange={e => setFilters({...filters, role: e.target.value})}>
                        <option value="">All Roles</option>
                        <option value="USER">Normal User</option>
                        <option value="ADMIN">Admin</option>
                        <option value="STORE_OWNER">Store Owner</option>
                    </select>
                    <button onClick={() => setFilters({ name: '', email: '', address: '', role: '' })}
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
                                <th style={styles.th} onClick={() => handleSort('role')}>
                                    Role {sortIcon('role')}
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.length === 0 ? (
                                <tr><td colSpan="4" style={styles.noData}>No users found</td></tr>
                            ) : (
                                users.map(user => (
                                    <tr key={user.id} style={styles.tr}>
                                        <td style={styles.td}>{user.name}</td>
                                        <td style={styles.td}>{user.email}</td>
                                        <td style={styles.td}>{user.address}</td>
                                        <td style={styles.td}>{getRoleBadge(user.role)}</td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                <p style={styles.count}>Total: {users.length} users</p>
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
    filterInput: { padding: '8px 12px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '14px', minWidth: '160px' },
    tableWrap: { background: 'white', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 1px 4px rgba(0,0,0,0.1)' },
    table: { width: '100%', borderCollapse: 'collapse' },
    thead: { backgroundColor: '#1e293b' },
    th: { padding: '14px 16px', textAlign: 'left', color: 'white', cursor: 'pointer', fontWeight: '500', userSelect: 'none' },
    tr: { borderBottom: '1px solid #f1f5f9', transition: 'background 0.2s' },
    td: { padding: '12px 16px', fontSize: '14px', color: '#334155' },
    noData: { padding: '24px', textAlign: 'center', color: '#94a3b8' },
    count: { marginTop: '12px', color: '#64748b', fontSize: '14px' },
    error: { color: '#ef4444', background: '#fef2f2', padding: '10px', borderRadius: '6px', marginBottom: '12px' },
    success: { color: '#10b981', background: '#f0fdf4', padding: '10px', borderRadius: '6px', marginBottom: '12px' },
    formCard: { background: 'white', padding: '24px', borderRadius: '12px', marginBottom: '24px', boxShadow: '0 1px 4px rgba(0,0,0,0.1)' },
    formGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' },
    field: { display: 'flex', flexDirection: 'column', gap: '6px' },
    input: { padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '14px' },
};

export default AdminUsers;