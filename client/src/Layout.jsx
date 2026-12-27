import { Outlet, useLocation } from 'react-router-dom'
import react from 'react'
import Header from './componants/Header.jsx'
import Footer from './componants/Footer.jsx'
import SplashScreen from './componants/Splash.jsx'
import Cart from './componants/Cart.jsx'
import Sidebar from './componants/Sidebar.jsx'
import { useEffect, useState } from 'react'
import AnnouncementBar from './componants/AnnouncementBar.jsx'
import { useSettings } from '../../shared/SettingConext';
import { openWhatsApp, generateProductMessage, generateCartMessage } from "./Utility.js";

export default function () {

    const [showCart, setShowCart] = react.useState(false)

    const {settings, loadingSettings} = useSettings()

    const [cartItems, setCartItems] = useState(() => {
        const savedCart = localStorage.getItem('cart');

        return savedCart ? JSON.parse(savedCart) : [];
    })

    function addItemInCart(product) {

        setCartItems(prevItems => {
            return [...prevItems, product]
        })

        setShowCart(true)

    }

    function removeItemInCart(productCode) {

        setCartItems(prevItems =>
            prevItems.filter(item =>
                item.code != productCode
            )
        )

    }

    function handleWhatsAppCheckout(product, isProduct) {
        const message = generateProductMessage(product, isProduct)
        openWhatsApp(message, (settings.contact_1 || settings.contact_2 || settings.contact_3))
    }
    function handleCartCheckout() {
        const message = generateCartMessage(cartItems)
        openWhatsApp(message, (settings.contact_1 || settings.contact_2 || settings.contact_3))
    }

    const [menuOpen, setMenuOpen] = react.useState(false)

    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(cartItems));
    }, [cartItems])

    const location = useLocation();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [location.pathname]);

    return (
        <>
            <SplashScreen />
            <AnnouncementBar />
            <Header
                onCartClick={() => setShowCart(true)}
                setMenuOpen={setMenuOpen}
            />
            <main>
                <Outlet context={
                    {
                        addItemInCart,
                        removeItemInCart,
                        cartItems,
                        handleWhatsAppCheckout
                    }
                } />
            </main>

            <Footer />

            {menuOpen &&
                <>
                    <div className="ov" style={{ zIndex: 45 }} onClick={() => setMenuOpen(false)} />
                    <Sidebar closeMenu={() => setMenuOpen(false)} />
                </>
            }

            {showCart &&
                <>
                    <div className="ov" style={{ zIndex: 45 }} onClick={() => setShowCart(false)} />
                    <Cart
                        handleCloseCart={() => setShowCart(false)}
                        cartItems={cartItems}
                        removeItem={removeItemInCart}
                        handleCartCheckout={handleCartCheckout}
                    />
                </>
            }

        </>
    )
}