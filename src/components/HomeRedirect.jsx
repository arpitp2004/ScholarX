import { Navigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';

/**
 * Redirects authenticated users away from the home page to their dashboard.
 * Renders children (Home page) if user is not logged in.
 */
export default function HomeRedirect({ children }) {
  const { user } = useUser();

  if (user) {
    const dashboardPath = user.role === 'admin' ? '/admin/dashboard' : '/student/dashboard';
    return <Navigate to={dashboardPath} replace />;
  }

  return children;
}
