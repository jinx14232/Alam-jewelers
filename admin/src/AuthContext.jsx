import React from 'react'
import { apiFetch } from '../../shared/api'

const AuthContext = React.createContext();

export function AuthProvider({ children }) {

    const [admin, setAdmin] = React.useState(null);
    const [loading, setLoading] = React.useState(true);

    React.useEffect(() => {
        async function checkSession() {
            try {
                const res = await apiFetch('/admin/auth/me', {
                    credentials: 'include'
                })

                setAdmin(res.admin)

            } catch (error) {
                console.log(error)
                setAdmin(null)
            } finally {
                setLoading(false)
            }
        }

        checkSession()
    }, [])


    async function login(phone, password) {
        try {
            const res = await apiFetch('/admin/login', {
                method: 'POST',
                credentials: 'include',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ phone, password })
            })

            // Login successful
            setAdmin(res.data || { id: 1 });

        } catch (error) {
            console.log(error)
            setAdmin(null)
        }
    }

    async function logout() {
        try {
            await apiFetch('/admin/logout', {
                method: 'POST',
                credentials: 'include'
            });
        } finally {
            setAdmin(null);
        }
    }

    return (
        <AuthContext.Provider value={{
            admin,
            loading,
            login,
            logout
        }}>
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth() {
    return React.useContext(AuthContext)
}