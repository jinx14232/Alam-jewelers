import React from 'react'
import { apiFetch } from '../../shared/api.js'
import { toast } from '../../shared/notify.js';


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
                setAdmin(res.data.admin)
            } catch (error) {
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

            setAdmin(res.data)
            return res
        } catch (error) {
            setAdmin(null)
            return error.message ? error : { message: "Error occured in Login", status: false }

        }
    }

    async function logout() {
        try {
            const response = await apiFetch('/admin/logout', {
                method: 'POST',
                credentials: 'include'
            })
            setAdmin(null)
            return response

        } catch (e) {
            return e.message ? e : { message: "Failed to log out!", status: false }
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