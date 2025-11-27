import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';

// Auth Pages
import Login from './pages/Login';
import Signup from './pages/Signup';

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminUsers from './pages/admin/AdminUsers';
import AdminStores from './pages/admin/AdminStores';

// User Pages
import UserStores from './pages/user/UserStores';
import ChangePassword from './pages/user/ChangePassword';

// Store Owner Pages
import StoreOwnerDashboard from './pages/storeowner/StoreOwnerDashboard';

// Components
import ProtectedRoute from './components/ProtectedRoute';

const RoleBasedRedirect = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Redirect based on user role
  if (user.role === 'admin') {
    return <Navigate to="/admin/dashboard" replace />;
  } else if (user.role === 'user') {
    return <Navigate to="/user/stores" replace />;
  } else if (user.role === 'store_owner') {
    return <Navigate to="/store-owner/dashboard" replace />;
  }

  return <Navigate to="/login" replace />;
};

const Unauthorized = () => (
  <div className="auth-container">
    <div className="auth-card" style={{ textAlign: 'center' }}>
      <h2>Access Denied</h2>
      <p style={{ marginTop: '1rem', color: '#666' }}>
        You don't have permission to access this page.
      </p>
      <button
        onClick={() => window.history.back()}
        className="btn btn-primary"
        style={{ marginTop: '2rem' }}
      >
        Go Back
      </button>
    </div>
  </div>
);

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/unauthorized" element={<Unauthorized />} />

          {/* Admin Routes */}
          <Route
            path="/admin/dashboard"
            element={
              <ProtectedRoute roles={['admin']}>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/users"
            element={
              <ProtectedRoute roles={['admin']}>
                <AdminUsers />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/stores"
            element={
              <ProtectedRoute roles={['admin']}>
                <AdminStores />
              </ProtectedRoute>
            }
          />

          {/* User Routes */}
          <Route
            path="/user/stores"
            element={
              <ProtectedRoute roles={['user']}>
                <UserStores />
              </ProtectedRoute>
            }
          />
          <Route
            path="/user/change-password"
            element={
              <ProtectedRoute roles={['user']}>
                <ChangePassword />
              </ProtectedRoute>
            }
          />

          {/* Store Owner Routes */}
          <Route
            path="/store-owner/dashboard"
            element={
              <ProtectedRoute roles={['store_owner']}>
                <StoreOwnerDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/store-owner/change-password"
            element={
              <ProtectedRoute roles={['store_owner']}>
                <ChangePassword />
              </ProtectedRoute>
            }
          />

          {/* Default Route */}
          <Route path="/" element={<RoleBasedRedirect />} />
          
          {/* 404 Route */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;

