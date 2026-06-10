import { useState } from "react";
import Navbar from "../components/Navbar";
import BookCard from "../components/BookCard";
import books from "../data/books";

function Books() {
    const [search, setSearch] = useState("");

    const filteredBooks = books.filter((book) =>
        book.title.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div>
            <Navbar />

            <h1>Books</h1>

            <input
                type="text"
                placeholder="Search books..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            <div
                style={{
                    display: "flex",
                    gap: "20px",
                    flexWrap: "wrap",
                    marginTop: "20px"
                }}
            >
                {filteredBooks.map((book) => (
                    <BookCard
                        key={book.id}
                        book={book}
                    />
                ))}
            </div>
        </div>
    );
}

export default Books;