"use client";

import { useEffect, useState } from "react";

const Search = () => {
  const suggestions = ["Car chase gone air-borne"]; // TODO: Make suggestion a name of a random article on the website

  const [search, setSearch] = useState(""); // Save info from the user
  const [placeholder, setPlaceholder] = useState(""); // Save info and put it into the placeholder

  // Types the first suggestion one character at a time.
  useEffect(() => {
    const currentWord = suggestions[0];

    // Stop when the entire suggestion has been typed.
    if (placeholder.length === currentWord.length) return;

    const timeout = setTimeout(() => {
      setPlaceholder(currentWord.substring(0, placeholder.length + 1));
    }, 180);

    return () => clearTimeout(timeout);
  }, [placeholder]);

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
