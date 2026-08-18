import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '@/features/auth/context/AuthContext';
export default function ProtectedRoute() { const { user, isLoading } = useAuth(); const location = useLocation(); if (isLoading) return <div className="page-loader"><span /></div>; if (!user) return <Navigate to={`/login?returnTo=${encodeURIComponent(location.pathname)}`} replace />; return <Outlet />; }
