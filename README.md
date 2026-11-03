# BookHive

A book search app built with React and Vite. Search by title, browse the results, and open a book to see its details. Book data and covers come from the [Open Library](https://openlibrary.org/developers/api) API, so no API key is needed.

## Features

- Search books by title (first 20 matches shown, with cover, author, first publish year and edition count)
- Book details page with cover and work information
- About page
- Loading state and a fallback cover when a book has none
- Client-side routing with React Router

## Tech stack

- React 19
- Vite 7
- React Router 7
- react-icons
- ESLint 9

## Getting started

You need Node.js `^20.19.0` or `>=22.12.0` (required by Vite 7) and npm.

```bash
git clone https://github.com/Premsaiboga/BookHive.git
cd BookHive
npm ci
npm run dev
```

Then open the local URL that Vite prints (usually http://localhost:5173).

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Build for production into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run ESLint |

## Project structure

```
src/
  App.jsx          Routes: /, /about, /book, /book/:id
  context.jsx      AppProvider: global state and the Open Library search request
  useGlobalContext.js  AppContext and the useGlobalContext hook
  pages/           Home, About
  components/      Navbar, Header, SearchForm, BookList, BookDetails, Loader
```

## How it works

- `context.jsx` keeps the search term, results and loading state in React context, and fetches `https://openlibrary.org/search.json?title=...` whenever the term changes.
- The book details page fetches `https://openlibrary.org/works/<id>.json`.
- The default search is "the lost world".
