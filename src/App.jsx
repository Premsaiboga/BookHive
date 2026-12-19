import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AppProvider } from "./context";

import Home from "./pages/Home/Home";
import About from "./pages/About/About";
import NotFound from "./pages/NotFound/NotFound";
import BookList from "./components/BookList/BookList";
import BookDetails from "./components/BookDetails/BookDetails";

function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          {/* Home acts as the main layout */}
          <Route path="/" element={<Home />}>
            <Route path="about" element={<About />} />
            <Route path="book" element={<BookList />} />
            <Route path="book/:id" element={<BookDetails />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
