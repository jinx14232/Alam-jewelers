import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from './AuthContext.jsx';

export default function ProtectedRoute() {

    const { admin, loading } = useAuth();

    if (loading) {
        return <div>Checking authentication...</div>;
    }

    if (!admin) {
        return <Navigate to="/login" replace />;
    }

    return <Outlet />;
}