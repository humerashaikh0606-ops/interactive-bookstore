import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

function Cart() {
    const { cartItems, removeFromCart } = useContext(CartContext);
    const navigate = useNavigate();
    const total = cartItems.reduce(
        (sum, item) => sum + item.price,
        0
    );

    return (
        <div>
            <h1>Shopping Cart</h1>

            {cartItems.length === 0 ? (
                <p>Cart is Empty</p>
            ) : (
                cartItems.map((book) => (
                    <div key={book.id}>
                        <h3>{book.title}</h3>
                        <p>₹{book.price}</p>

                        <button onClick={() => removeFromCart(book.id)}>
                            Remove
                        </button>
                    </div>
                ))
            )}
            <h2>Total: ₹{total}</h2>
            <button onClick={() => navigate("/checkout")}>
                Proceed to Checkout
            </button>
        </div>
    );
}

export default Cart;