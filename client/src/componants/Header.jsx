import '../style.css'
// import logoImg from '../assets/logo.png'
import { NavLink } from 'react-router-dom'

function Header(props) {

    return (
        <header>
            <nav className="nav-bar">

                <div className="links links-left">

                    <NavLink to="/">
                        Home
                    </NavLink>
                    <NavLink to="/collection" end>
                        Collections
                    </NavLink>
                    <NavLink to="/bars">
                        Bars
                    </NavLink>
                    {/* <a href="#contact">Contacts</a> */}
                    <a href="#contact">☎</a>

                </div>

                <button className="menu-btn" onClick={props.setMenuOpen}>
                    ☰
                </button>

                <div className="logo">
                    <img src='/logo.png' className='logo-img' alt="logo" />
                    <div className="text">
                        <h2>ALAM</h2>
                        <span>JEWELLERS</span>
                    </div>
                </div>

                <div className="links links-right">

                    <NavLink to="/liverates">
                        Live Rates
                    </NavLink>

                    <NavLink to="/announcements">
                        Announcements
                    </NavLink>

                    <button className="cart-btn right" onClick={props.onCartClick}><svg xmlns="http://w3.org" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-label="Cart">
                        <circle cx="9" cy="21" r="1"></circle>
                        <circle cx="20" cy="21" r="1"></circle>
                        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                    </svg></button>

                </div>

            </nav>
        </header>
    )
}

export default Header