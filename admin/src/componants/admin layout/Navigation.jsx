import { NavLink } from 'react-router-dom'
//class was assign wrt mobile and desktop navigation
function Navigation({ _class, closeMenu }) {
    return (
        <nav className={_class}>

            <NavLink to="/" end onClick={closeMenu}>
                Dashboard
            </NavLink>

            <NavLink to="/admin/metals" onClick={closeMenu}>
                Metals/Rates
            </NavLink>

            <NavLink to="/admin/bars" onClick={closeMenu}>
                Add Bar
            </NavLink>

            <NavLink to="/admin/products" onClick={closeMenu}>
                Add Product
            </NavLink>

            <NavLink to="/admin/categories" onClick={closeMenu}>
                Categories
            </NavLink>

            <NavLink to="/admin/announcements" onClick={closeMenu}>
                Announcements
            </NavLink>

            <NavLink to="/admin/settings" onClick={closeMenu}>
                Business Settings
            </NavLink>

        </nav>
    )
}

export default Navigation