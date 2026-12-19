import test from "node:test";
import assert from "node:assert/strict";

import {
  DEFAULT_SEARCH_TERM,
  NO_RESULT_TITLE,
  SEARCH_RESULT_TITLE,
  buildSearchUrl,
  coverUrl,
  descriptionText,
  isBlankSearch,
  joinList,
  normalizeSearchBook,
  normalizeSearchResponse,
  normalizeWorkDetails,
  resultTitleFor,
  workIdFromKey,
} from "./openLibrary.js";

test("buildSearchUrl trims and encodes the term", () => {
  assert.equal(buildSearchUrl("dune"), "https://openlibrary.org/search.json?title=dune");
  assert.equal(buildSearchUrl("  dune messiah  "), "https://openlibrary.org/search.json?title=dune%20messiah");
  assert.equal(buildSearchUrl("cats & dogs"), "https://openlibrary.org/search.json?title=cats%20%26%20dogs");
  assert.equal(buildSearchUrl("what?#"), "https://openlibrary.org/search.json?title=what%3F%23");
  assert.equal(buildSearchUrl(undefined), "https://openlibrary.org/search.json?title=");
});

test("workIdFromKey strips the works prefix and tolerates odd keys", () => {
  assert.equal(workIdFromKey("/works/OL123W"), "OL123W");
  assert.equal(workIdFromKey("OL123W"), "OL123W");
  assert.equal(workIdFromKey(undefined), "");
  assert.equal(workIdFromKey(42), "");
});

test("coverUrl builds a cover link only when there is a cover id", () => {
  assert.equal(coverUrl(240727), "https://covers.openlibrary.org/b/id/240727-L.jpg");
  assert.equal(coverUrl(240727, "S"), "https://covers.openlibrary.org/b/id/240727-S.jpg");
  assert.equal(coverUrl(undefined), null);
  assert.equal(coverUrl(0), null);
});

test("normalizeSearchBook keeps the fields the list renders", () => {
  const book = normalizeSearchBook({
    key: "/works/OL123W",
    title: "Dune",
    author_name: ["Frank Herbert"],
    cover_i: 240727,
    edition_count: 12,
    first_publish_year: 1965,
  });

  assert.deepEqual(book, {
    id: "OL123W",
    title: "Dune",
    author: ["Frank Herbert"],
    cover_id: 240727,
    cover_img: "https://covers.openlibrary.org/b/id/240727-L.jpg",
    edition_count: 12,
    first_publish_year: 1965,
  });
});

test("normalizeSearchBook fills gaps instead of leaving undefined fields", () => {
  const book = normalizeSearchBook({ key: "/works/OL9W" });

  assert.equal(book.title, "Untitled");
  assert.deepEqual(book.author, []);
  assert.equal(book.cover_img, null);
  assert.equal(normalizeSearchBook().id, "");
});

test("normalizeSearchResponse survives a response without docs", () => {
  assert.deepEqual(normalizeSearchResponse({ docs: [{ key: "/works/OL1W" }] }).length, 1);
  assert.deepEqual(normalizeSearchResponse({}), []);
  assert.deepEqual(normalizeSearchResponse(null), []);
});

test("resultTitleFor treats a single result as a result", () => {
  assert.equal(resultTitleFor(1), SEARCH_RESULT_TITLE);
  assert.equal(resultTitleFor(20), SEARCH_RESULT_TITLE);
  assert.equal(resultTitleFor(0), NO_RESULT_TITLE);
});

test("descriptionText accepts both shapes the works API returns", () => {
  assert.equal(descriptionText("A plain string."), "A plain string.");
  assert.equal(descriptionText({ type: "/type/text", value: "Nested value." }), "Nested value.");
  assert.equal(descriptionText(undefined), "No description found");
  assert.equal(descriptionText({ type: "/type/text" }), "No description found");
});

test("joinList joins arrays and falls back on empty ones", () => {
  assert.equal(joinList(["a", "b"], "none"), "a, b");
  assert.equal(joinList([], "none"), "none");
  assert.equal(joinList(undefined, "none"), "none");
});

test("normalizeWorkDetails handles covers, subjects and a missing work", () => {
  const details = normalizeWorkDetails({
    title: "Dune",
    description: { value: "A desert planet." },
    covers: [240727],
    subject_places: ["Arrakis"],
    subject_times: [],
    subjects: ["Science fiction", "Deserts"],
  });

  assert.equal(details.title, "Dune");
  assert.equal(details.description, "A desert planet.");
  assert.equal(details.cover_img, "https://covers.openlibrary.org/b/id/240727-L.jpg");
  assert.equal(details.subject_places, "Arrakis");
  assert.equal(details.subject_times, "No subject times found");
  assert.equal(details.subjects, "Science fiction, Deserts");
});

test("normalizeWorkDetails falls back when the covers array is empty", () => {
  const details = normalizeWorkDetails({ title: "Dune", covers: [] });
  assert.equal(details.cover_img, null);
});

test("normalizeWorkDetails returns null for a not-found payload", () => {
  assert.equal(normalizeWorkDetails({ error: "notfound" }), null);
  assert.equal(normalizeWorkDetails(null), null);
});

test("isBlankSearch ignores punctuation-only and empty input", () => {
  assert.equal(isBlankSearch(""), true);
  assert.equal(isBlankSearch("   "), true);
  assert.equal(isBlankSearch("!!!"), true);
  assert.equal(isBlankSearch("dune"), false);
  assert.equal(isBlankSearch(DEFAULT_SEARCH_TERM), false);
});
