# BookHive

A small React app for finding books by title. Search results and book details come from the public [Open Library](https://openlibrary.org/developers/api) API, so no API key is needed.

## Stack

- React 19 with Vite
- React Router for the `/book` and `/book/:id` routes
- react-icons for the search and navigation icons

## Run it locally

```bash
npm install
npm run dev      # http://localhost:5173
```

## Checks

```bash
npm run lint     # eslint
npm test         # node --test, covers the Open Library helpers in src/lib
npm run build    # production build into dist/
```

## Layout

- `src/context.jsx` - fetches search results and holds the search state
- `src/lib/openLibrary.js` - URL building and response normalising for the Open Library API, with tests next to it in `openLibrary.test.js`
- `src/components` - search form, result list, book details, navbar, loader
- `src/pages` - home layout and the about page
