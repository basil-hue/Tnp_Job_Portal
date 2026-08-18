import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import type { RootState } from '../store/store';

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles: ('ADMIN' | 'CANDIDATE' | 'USER')[];
  redirectTo?: string;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ 
  children, 
  allowedRoles, 
  redirectTo 
}) => {
  const { isAuthenticated, user } = useSelector((state: RootState) => state.auth);
  const location = useLocation();

  if (!isAuthenticated) {
    // If attempting to access admin route, redirect to admin login
    const targetRedirect = redirectTo || (allowedRoles.includes('ADMIN') ? '/admin/login' : '/login');
    return <Navigate to={targetRedirect} state={{ from: location }} replace />;
  }

  // Check role authorization
  if (user && !allowedRoles.includes(user.role)) {
    // Redirect to their default dashboard or portal login if wrong role
    const fallback = user.role === 'ADMIN' ? '/admin' : '/user';
    return <Navigate to={fallback} replace />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;
