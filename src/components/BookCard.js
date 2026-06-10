import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function BookCard({ book }) {
    const { addToCart } = useContext(CartContext);

    return (
        <div
            style={{
                border: "1px solid #ccc",
                padding: "10px",
                margin: "10px",
                width: "220px",
            }}
        >
            <img
                src={book.image}
                alt={book.title}
                width="150"
            />

            <h3>{book.title}</h3>

            <p>Author: {book.author}</p>

            <p>₹{book.price}</p>

            <button onClick={() => addToCart(book)}>
                Add to Cart
            </button>
        </div>
    );
}

export default BookCard;