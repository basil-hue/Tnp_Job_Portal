import { Routes, Route, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import type { RootState } from './store/store';
import Login from './pages/Login';
import Register from './pages/Register';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import UserDashboard from './pages/UserDashboard';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  const { isAuthenticated, user } = useSelector((state: RootState) => state.auth);

  return (
    <Routes>
      <Route 
        path="/" 
        element={
          <Navigate to={isAuthenticated ? (user?.role === 'ADMIN' ? '/admin' : '/user') : '/login'} replace />
        } 
      />
      
      {/* Candidate Auth Routes */}
      <Route path="/login" element={!isAuthenticated ? <Login /> : <Navigate to="/" replace />} />
      <Route path="/register" element={!isAuthenticated ? <Register /> : <Navigate to="/" replace />} />
      
      {/* Admin Auth Route */}
      <Route path="/admin/login" element={!isAuthenticated ? <AdminLogin /> : <Navigate to="/" replace />} />
      
      {/* Protected Portals */}
      <Route 
        path="/admin/*" 
        element={
          <ProtectedRoute allowedRoles={['ADMIN']} redirectTo="/admin/login">
            <AdminDashboard />
          </ProtectedRoute>
        } 
      />
      
      <Route 
        path="/user/*" 
        element={
          <ProtectedRoute allowedRoles={['CANDIDATE', 'USER']} redirectTo="/login">
            <UserDashboard />
          </ProtectedRoute>
        } 
      />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
