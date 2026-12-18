import React, { useEffect, useRef } from "react";
import { FaSearch } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useGlobalContext } from "../../hooks/useGlobalContext";
import { DEFAULT_SEARCH_TERM, isBlankSearch } from "../../lib/openLibrary";
import "./SearchForm.css";

const EMPTY_SEARCH_NOTICE = "Please enter something to search for.";

const SearchForm = () => {
  const { setSearchTerm, setNotice } = useGlobalContext();
  const searchText = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    searchText.current?.focus();
  }, []);

  const handleSubmit = (event) => {
    event.preventDefault();
    const term = searchText.current?.value.trim() ?? "";

    if (isBlankSearch(term)) {
      setNotice(EMPTY_SEARCH_NOTICE);
      setSearchTerm(DEFAULT_SEARCH_TERM);
    } else {
      setNotice("");
      setSearchTerm(term);
    }

    navigate("/book");
  };

  return (
    <div className="search-form">
      <div className="container">
        <div className="search-form-content">
          <form className="search-form" onSubmit={handleSubmit}>
            <div className="search-form-elem flex flex-sb bg-white">
              <input
                type="text"
                className="form-control"
                placeholder="The Lost World ..."
                aria-label="Search books by title"
                ref={searchText}
              />
              <button type="submit" className="flex flex-c" aria-label="Search">
                <FaSearch className="text-purple" size={32} />
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SearchForm;
