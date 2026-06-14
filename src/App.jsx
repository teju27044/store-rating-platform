import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Signup from './pages/Signup';
import UpdatePassword from './pages/UpdatePassword';
import AdminDashboard from './pages/admin/Dashboard';
import AdminUsers from './pages/admin/UserList';
import AdminStores from './pages/admin/StoreList';
import UserStores from './pages/user/StoreList';
import OwnerDashboard from './pages/owner/Dashboard';

function App() {
    return (
        <AuthProvider>
            <BrowserRouter>
                <Routes>
                    <Route path="/login" element={<Login />} />
                    <Route path="/signup" element={<Signup />} />
                    <Route path="/" element={<Navigate to="/login" />} />

                    {/* Admin Routes */}
                    <Route element={<ProtectedRoute role="ADMIN" />}>
                        <Route path="/admin/dashboard" element={<AdminDashboard />} />
                        <Route path="/admin/users" element={<AdminUsers />} />
                        <Route path="/admin/stores" element={<AdminStores />} />
                        <Route path="/admin/password" element={<UpdatePassword />} />
                    </Route>

                    {/* User Routes */}
                    <Route element={<ProtectedRoute role="USER" />}>
                        <Route path="/stores" element={<UserStores />} />
                        <Route path="/user/password" element={<UpdatePassword />} />
                    </Route>

                    {/* Owner Routes */}
                    <Route element={<ProtectedRoute role="STORE_OWNER" />}>
                        <Route path="/owner/dashboard" element={<OwnerDashboard />} />
                        <Route path="/owner/password" element={<UpdatePassword />} />
                    </Route>
                </Routes>
            </BrowserRouter>
        </AuthProvider>
    );
}

export default App;