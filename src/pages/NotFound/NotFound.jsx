import React from "react";
import { Link } from "react-router-dom";
import "./NotFound.css";

const NotFound = () => {
  return (
    <section className="not-found">
      <div className="container">
        <div className="section-title">
          <h2>Page not found</h2>
        </div>
        <p className="not-found-text">
          That page does not exist. You can search for a book from the box above, or go back to
          the home page.
        </p>
        <Link to="/" className="not-found-link text-uppercase fw-7 ls-1">
          Back to home
        </Link>
      </div>
    </section>
  );
};

export default NotFound;
