import { useEffect, useRef } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

const ProtectedRoute = ({ children, requireAuth = true }) => {
  const { isAuthenticated, loading, user, getCurrentUserProfile } = useAuth();
  const location = useLocation();
  const hasFetchedUser = useRef(false);

  useEffect(() => {
    // Don't run if we're loading
    if (loading) {
      return;
    }
    
    // Debug logging
    console.log('ProtectedRoute useEffect:', {
      isAuthenticated,
      loading,
      hasUser: !!user,
      hasFetchedUser: hasFetchedUser.current
    });
    
    // If user is authenticated but no user data and we haven't fetched yet, fetch it
    if (isAuthenticated && !user && !hasFetchedUser.current) {
      console.log('Fetching user profile...');
      hasFetchedUser.current = true;
      getCurrentUserProfile().catch(() => {
        // If fetching user profile fails, user will be logged out automatically
        // by the auth interceptor
        hasFetchedUser.current = false; // Reset flag on error
      });
    }
    
    // Reset flag when user data becomes available
    if (user && hasFetchedUser.current) {
      console.log('User data available, resetting flag');
      hasFetchedUser.current = false;
    }
  }, [isAuthenticated, loading, user, getCurrentUserProfile]);

  // Show loading spinner while checking authentication
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  // If authentication is required and user is not authenticated
  if (requireAuth && !isAuthenticated) {
    // Redirect to signin page with return url
    return <Navigate to="/signin" state={{ from: location }} replace />;
  }

  // If authentication is not required and user is authenticated
  if (!requireAuth && isAuthenticated) {
    // Redirect to dashboard
    return <Navigate to="/dashboard" replace />;
  }

  // Render children if authentication requirements are met
  return children;
};

export default ProtectedRoute;
