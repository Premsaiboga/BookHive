import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";
import Loading from "../Loader/Loader";
import coverImg from "../../images/cover_not_found.jpg";
import { WORKS_ENDPOINT, normalizeWorkDetails } from "../../lib/openLibrary";
import "./BookDetails.css";

const DETAILS_ERROR_MESSAGE =
  "Could not load this book right now. Check your connection and try again.";

const BookDetails = () => {
  const { id } = useParams();
  const [loading, setLoading] = useState(false);
  const [book, setBook] = useState(null);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    let active = true;

    const getBookDetails = async () => {
      setLoading(true);
      setError("");

      try {
        const response = await fetch(`${WORKS_ENDPOINT}${encodeURIComponent(id ?? "")}.json`);

        if (!response.ok) {
          throw new Error(`Work request failed with status ${response.status}`);
        }

        const data = await response.json();

        if (!active) return;

        const details = normalizeWorkDetails(data);

        setBook(details);
        setError(details ? "" : "We could not find that book.");
      } catch {
        if (!active) return;

        setBook(null);
        setError(DETAILS_ERROR_MESSAGE);
      } finally {
        if (active) setLoading(false);
      }
    };

    getBookDetails();

    return () => {
      active = false;
    };
  }, [id]);

  if (loading) return <Loading />;

  return (
    <section className="book-details">
      <div className="container">
        <button type="button" className="flex flex-c back-btn" onClick={() => navigate("/book")}>
          <FaArrowLeft size={22} />
          <span className="fs-18 fw-6">Go Back</span>
        </button>

        {error ? (
          <div className="book-details-item">
            <span>{error}</span>
          </div>
        ) : (
          <div className="book-details-content grid">
            <div className="book-details-img">
              <img src={book?.cover_img || coverImg} alt="cover img" />
            </div>
            <div className="book-details-info">
              <div className="book-details-item title">
                <span className="fw-6 fs-24">{book?.title}</span>
              </div>
              <div className="book-details-item description">
                <span>{book?.description}</span>
              </div>
              <div className="book-details-item">
                <span className="fw-6">Subject Places: </span>
                <span className="text-italic">{book?.subject_places}</span>
              </div>
              <div className="book-details-item">
                <span className="fw-6">Subject Times: </span>
                <span className="text-italic">{book?.subject_times}</span>
              </div>
              <div className="book-details-item">
                <span className="fw-6">Subjects: </span>
                <span>{book?.subjects}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default BookDetails;
