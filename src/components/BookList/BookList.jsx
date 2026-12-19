import React from "react";
import { useGlobalContext } from "../../hooks/useGlobalContext";
import Book from "../BookList/Book";
import Loading from "../Loader/Loader";
import coverImg from "../../images/cover_not_found.jpg";
import "./BookList.css";

const BookList = () => {
  const { books, loading, resultTitle, error, notice } = useGlobalContext();

  const booksWithCovers = books.map((singleBook) => ({
    ...singleBook,
    cover_img: singleBook.cover_img || coverImg,
  }));

  if (loading) return <Loading />;

  return (
    <section className="booklist">
      <div className="container">
        <div className="section-title">
          <h2>{error || resultTitle}</h2>
          {notice && <p className="booklist-notice">{notice}</p>}
        </div>

        <div className="booklist-content grid">
          {booksWithCovers.slice(0, 30).map((item, index) => (
            <Book key={item.id || `${item.title}-${index}`} book={item} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default BookList;
