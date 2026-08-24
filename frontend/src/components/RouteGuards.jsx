import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export function ProtectedRoute({ children }) {
  const { isAuthenticated, initializing } = useAuth();
  const location = useLocation();

  if (initializing) return null;

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }
  return children;
}

export function GuestOnlyRoute({ children }) {
  const { isAuthenticated, initializing } = useAuth();

  if (initializing) return null;

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }
  return children;
}

export function DoctorProtectedRoute({ children }) {
  const { isDoctor, initializing } = useAuth();

  if (initializing) return null;

  if (!isDoctor) {
    return <Navigate to="/doctor/login" replace />;
  }
  return children;
}

export function DoctorGuestOnlyRoute({ children }) {
  const { isDoctor, initializing } = useAuth();

  if (initializing) return null;

  if (isDoctor) {
    return <Navigate to="/doctor/dashboard" replace />;
  }
  return children;
}
