import { useNavigate } from "react-router-dom"
import { titleCase } from "../Utility"

function Cart(props) {

    const navigate = useNavigate()
    
    return (

        <section className="cart-drawer">

            <header>
                <h2>Your Cart</h2>
                <button className="x" style={{ position: "static" }} onClick={props.handleCloseCart}>×</button>
            </header>

            <div className="cart-count">
                <p>You current have {props.cartItems.length} items</p>
            </div>

            <div className="items">
                {props.cartItems.length == 0 && <p className="empty">Your cart is empty.</p>}

                {props.cartItems.map((i, idx) => (

                    <div className="item" key={i.id + idx} onClick={
                        () => {
                            props.handleCloseCart();
                            navigate(i.metal ? `/bar/${i.id}` : `/product/${i.id}`)
                        }
                    }>

                        <img src={i.images ? i.images[0].image_url : i.image_url} alt={i.name} className="cover img" />

                        <div>
                            <strong>{titleCase(i.name)} ({i.code})</strong>
                            {i.metal ?
                                <div className="meta">{i.brand} . {i.metal}</div>
                                :
                                <div className="meta">{i.gender} . {i.category}</div>
                            }

                            <button className="remove-item" onClick={(e) => { e.stopPropagation(); props.removeItem(i.code) }}>Remove</button>
                        </div>
                    </div>

                ))}

            </div>

            {props.cartItems.length > 0 && (

                <footer>
                    <button className="btn whatsapp" onClick={props.handleCartCheckout}>
                        Ask on WhatsApp
                    </button>
                    <p>No payment is taken here. We will reply with availability and price.</p>
                </footer>

            )}

        </section>
    )
}

export default Cart