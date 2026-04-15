import { Navigate, Outlet } from 'react-router-dom';
import { useUser } from '../context/UserContext';

/**
 * ProtectedRoute enforces role-based access control on the frontend.
 * 
 * @param {string} allowedRole - The role required to access the route ('student' or 'admin').
 */
export default function ProtectedRoute({ allowedRole }) {
  const { user } = useUser();

  // 1. If not logged in, force to login page
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // 2. If role doesn't match, bounce them to their rightful dashboard
  if (allowedRole && user.role !== allowedRole) {
    const redirectPath = user.role === 'admin' ? '/admin/dashboard' : '/student/dashboard';
    return <Navigate to={redirectPath} replace />;
  }

  // 3. Otherwise, proceed to the requested route
  return <Outlet />;
}
