import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  DEFAULT_SEARCH_TERM,
  buildSearchUrl,
  normalizeSearchResponse,
  resultTitleFor,
} from "./lib/openLibrary";

const AppContext = React.createContext();

const SEARCH_ERROR_MESSAGE =
  "Could not load books right now. Check your connection and try again.";

const AppProvider = ({ children }) => {
  const [searchTerm, setSearchTerm] = useState(DEFAULT_SEARCH_TERM);
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [resultTitle, setResultTitle] = useState("");
  const latestRequest = useRef(0);

  const fetchBooks = useCallback(async () => {
    const requestId = latestRequest.current + 1;
    latestRequest.current = requestId;

    setLoading(true);
    setError("");

    try {
      const response = await fetch(buildSearchUrl(searchTerm));

      if (!response.ok) {
        throw new Error(`Search request failed with status ${response.status}`);
      }

      const data = await response.json();

      // A newer search started while this one was in flight: drop the stale result.
      if (requestId !== latestRequest.current) return;

      const newBooks = normalizeSearchResponse(data);
      setBooks(newBooks);
      setResultTitle(resultTitleFor(newBooks.length));
    } catch {
      if (requestId !== latestRequest.current) return;

      setBooks([]);
      setResultTitle("");
      setError(SEARCH_ERROR_MESSAGE);
    } finally {
      if (requestId === latestRequest.current) {
        setLoading(false);
      }
    }
  }, [searchTerm]);

  useEffect(() => {
    fetchBooks();
  }, [fetchBooks]);

  return (
    <AppContext.Provider
      value={{
        loading,
        books,
        error,
        notice,
        setNotice,
        setSearchTerm,
        resultTitle,
        setResultTitle,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export { AppContext, AppProvider };
