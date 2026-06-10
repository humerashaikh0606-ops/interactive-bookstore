import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Navbar() {
    const { cartItems } = useContext(CartContext);

    return (
        <nav>
            <h2>📚 BookStore</h2>

            <Link to="/">Home</Link>{" | "}
            <Link to="/books">Books</Link>{" | "}
            <Link to="/cart">
                Cart ({cartItems.length})
            </Link>
        </nav>
    );
}

export default Navbar;