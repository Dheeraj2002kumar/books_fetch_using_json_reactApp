import React, { useState, useEffect } from "react";
import "./BookList.css";

function BookList() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    fetch("/books.json") 
      .then((response) => response.json())
      .then((data) => setBooks(data))
      .catch((error) => console.error("Error fetching books:", error));
  }, []);

  return (
    <div>
      <h1>Book Collection</h1>
      {books.length > 0 ? (
        <ul className="book-list">
          {books.map((book, index) => (
            <li key={index} className="book-item">
              <h2>{book.title}</h2>
              <p>
                <strong>Author:</strong> {book.author}
              </p>
              <p>
                <strong>Publisher:</strong> {book.publisher}
              </p>
              <p>
                <strong>Year of Launch:</strong> {book.yearOfLaunch}
              </p>
              <p>
                <strong>Price:</strong> ${book.price.toFixed(2)}
              </p>
              <p>
                <strong>Pages:</strong> {book.pages}
              </p>
            </li>
          ))}
        </ul>
      ) : (
        <p>Loading books...</p>
      )}
    </div>
  );
}

export default BookList;
