import { useAuth } from "../../AuthContext"
import { useState } from "react"
import Loader from "../../../../shared/Loader"
import Navigation from './Navigation.jsx'
import { toast, confirmAction } from "../../../../shared/notify.js"
function Sidebar({ menuOpen, closeMenu }) {

    const { admin, logout } = useAuth()
    const [loading, setLoading] = useState(false)

    async function handleLogOut() {
        const confrim = await confirmAction('Log Out?', "Are you sure to logout?", 'Log Out')
        if (!confrim)
            return
        setLoading(true)
        try {

            const result = await logout()
            toast(result.message)


        } catch (e) {
            toast(e.message || 'Could not log out!')
        }
        finally {
            setLoading(false)
        }
    }
    return (
        <aside className={`sidebar ${menuOpen ? 'open' : ''}`}>
            {loading && <Loader variant="screen" message="Logging out..." />}
            <button
                className="x"
                onClick={closeMenu}
            >
                ✕
            </button>

            <div className="sidebar-logo logo">
                <img src="/logo.png" alt="logo" className='logo-img' />
                <h2>ALAM</h2>
                <span>JEWELERS</span>
            </div>

            <Navigation
                _class="sidebar-nav"
                closeMenu={closeMenu}
            />

            <div className="admin-button" onClick={handleLogOut}>
                <div className="admin-avatar">
                    A
                </div>
                <span>Welcome, {admin.name}</span>
            </div>

        </aside>
    )
}

export default Sidebar