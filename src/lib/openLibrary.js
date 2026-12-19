export const SEARCH_ENDPOINT = "https://openlibrary.org/search.json?title=";
export const WORKS_ENDPOINT = "https://openlibrary.org/works/";
export const COVER_ENDPOINT = "https://covers.openlibrary.org/b/id/";

export const DEFAULT_SEARCH_TERM = "the lost world";
export const SEARCH_RESULT_TITLE = "Your Search Result";
export const NO_RESULT_TITLE = "No Search Result Found!";

export const COVER_NOT_FOUND_MESSAGE = "No description found";

export function buildSearchUrl(term) {
  const query = String(term ?? "").trim();
  return `${SEARCH_ENDPOINT}${encodeURIComponent(query)}`;
}

export function workIdFromKey(key) {
  if (typeof key !== "string") return "";
  return key.replace("/works/", "");
}

export function coverUrl(coverId, size = "L") {
  return coverId ? `${COVER_ENDPOINT}${coverId}-${size}.jpg` : null;
}

export function normalizeSearchBook(doc) {
  const book = doc ?? {};

  return {
    id: workIdFromKey(book.key),
    title: book.title || "Untitled",
    author: Array.isArray(book.author_name) ? book.author_name : [],
    cover_id: book.cover_i ?? null,
    cover_img: coverUrl(book.cover_i),
    edition_count: book.edition_count ?? null,
    first_publish_year: book.first_publish_year ?? null,
  };
}

export function normalizeSearchResponse(data) {
  const docs = Array.isArray(data?.docs) ? data.docs : [];
  return docs.map(normalizeSearchBook);
}

export function resultTitleFor(count) {
  return count > 0 ? SEARCH_RESULT_TITLE : NO_RESULT_TITLE;
}

export function descriptionText(description) {
  if (typeof description === "string") return description;
  if (description && typeof description.value === "string") return description.value;
  return COVER_NOT_FOUND_MESSAGE;
}

export function joinList(list, fallback) {
  return Array.isArray(list) && list.length > 0 ? list.join(", ") : fallback;
}

export function normalizeWorkDetails(data) {
  if (!data || data.error) return null;

  const covers = Array.isArray(data.covers) ? data.covers : [];

  return {
    title: data.title || "Untitled",
    description: descriptionText(data.description),
    cover_img: coverUrl(covers[0]),
    subject_places: joinList(data.subject_places, "No subject places found"),
    subject_times: joinList(data.subject_times, "No subject times found"),
    subjects: joinList(data.subjects, "No subjects found"),
  };
}

export function isBlankSearch(term) {
  return String(term ?? "").trim().replace(/[^\w\s]/gi, "").length === 0;
}
