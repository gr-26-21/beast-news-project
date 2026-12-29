"use client";

import { useEffect, useState } from "react";

const Search = () => {
  // Store what the user types into the search Field

  const suggestions = [
    "Car chase gone air-borne",
    "New oak wood influence the stock market",
    "Breaking Chews",
    "Bear gone Bearserk",
  ];
  const [search, setSearch] = useState(""); // Store what user types
  const [placeholder, setPlaceholder] = useState(""); // Stores currently visible placeholder text
  const [wordIndex, setWordIndex] = useState(0); // Track which suggestion we're displaying
  const [deleting, setDeleting] = useState(false); // Tells us wheter we're typing or deleting

  // TODO: Add animated placeholder that cycles through suggestions

  useEffect(() => {
    const currentWord = suggestions[wordIndex];

    const timeout = setTimeout(
      () => {
        if (!deleting) {
          setPlaceholder(currentWord.substring(0, placeholder.length + 1));

          if (placeholder.length + 1 === currentWord.length) {
            setDeleting(true);
          }
        } else {
          setPlaceholder(currentWord.substring(0, placeholder.length - 1));

          if (placeholder.length === 1) {
            setDeleting(false);
            setWordIndex((prev) => (prev + 1) % suggestions.length);
          }
        }
      },
      deleting ? 100 : placeholder.length === currentWord.length ? 2000 : 180
    );

    return () => clearTimeout(timeout);
  }, [placeholder, deleting, wordIndex]);

  // TODO: Add a dropdown that opens when search field is focused.
  // TODO: Add a dark overlay behind the dropdown
  // TODO: Close dropdown when clicking outside or pressing Escape

  // Add trending search suggestions
  // Initially they can be manually defined in a simple array

  // TODO: Add recent articles.
  // Later, retrieve the latest articles from Prisma

  // TODO: Add recent authors
  // Later, retrieve authors from Prisma

  // TODO: Add search results
  // Later, send the search query to an API route that searches articles and authors in Prisma

  return (
    <div className="w-full max-w-2xl">
      {/* Main search input */}
      <input
        type="search"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        placeholder={`Search ${placeholder}...`}
        className="w-full rounded-full border border-gray-200 px-5 py-3 text-sm transition outline-none focus:border-gray-400"
      />
    </div>
  );
};

export default Search;
