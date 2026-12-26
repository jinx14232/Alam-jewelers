import { NavLink } from 'react-router-dom'

function Sidebar({ closeMenu }) {

    return (
        <aside className='sidebar'>

            <button
                className="x"
                onClick={closeMenu}
            >
                ✕
            </button>

            <div className="sidebar-logo logo">
                <img src="/logo.png" alt="logo" className='logo-img' />
                <div className="text">
                    <h2>ALAM</h2>
                    <span>JEWELLERS</span>
                </div>
            </div>

            <div className="links">

                <NavLink to="/" onClick={closeMenu}>
                    Home
                </NavLink>
                <NavLink to="/collection" onClick={closeMenu} end>
                    Collections
                </NavLink>

                <NavLink to="/bars" onClick={closeMenu}>
                    Bars
                </NavLink>

                <NavLink to="/liverates" onClick={closeMenu}>
                    Live Rates
                </NavLink>

                <NavLink to="/announcements" onClick={closeMenu}>
                    Announcements
                </NavLink>

                <a href="#contact">Contacts</a>

            </div>


        </aside>
    )
}
export default Sidebar