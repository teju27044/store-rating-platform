import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const getPasswordRoute = () => {
        if (user?.role === 'ADMIN') return '/admin/password';
        if (user?.role === 'STORE_OWNER') return '/owner/password';
        return '/user/password';
    };

    return (
        <nav style={styles.nav}>
            <h2 style={styles.logo} onClick={() => {
                if (user?.role === 'ADMIN') navigate('/admin/dashboard');
                else if (user?.role === 'STORE_OWNER') navigate('/owner/dashboard');
                else navigate('/stores');
            }}>🏪 Store Rating</h2>
            <div style={styles.right}>
                <span style={styles.email}>{user?.sub}</span>
                <span style={styles.role}>{user?.role}</span>
                <button onClick={() => navigate(getPasswordRoute())} style={styles.passBtn}>
                    🔒 Password
                </button>
                <button onClick={handleLogout} style={styles.btn}>
                    Logout
                </button>
            </div>
        </nav>
    );
};

const styles = {
    nav: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 24px', backgroundColor: '#1e293b', color: 'white' },
    logo: { margin: 0, fontSize: '20px', cursor: 'pointer' },
    right: { display: 'flex', alignItems: 'center', gap: '12px' },
    email: { fontSize: '14px', color: '#94a3b8' },
    role: { fontSize: '12px', background: '#3b82f6', padding: '2px 8px', borderRadius: '12px' },
    passBtn: { padding: '6px 12px', background: '#475569', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '13px' },
    btn: { padding: '6px 14px', background: '#ef4444', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }
};

export default Navbar;