import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from './AuthContext.jsx';
import Loader from '../../shared/Loader.jsx';

export default function ProtectedRoute() {

    const { admin, loading } = useAuth()

    if (loading) {
        return <Loader variant='screen' message='Checking authentication...' />
    }

    if (!admin) {
        return (
            <Navigate
                to="/login"
            />
        )
    }

    return <Outlet />;
}