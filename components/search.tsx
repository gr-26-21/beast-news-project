"use client";

import { useEffect, useState } from "react";

const Search = () => {
  const suggestions = ["Car chase gone air-borne"];

  const [search, setSearch] = useState("");
  // Stores text that the user is typing into search input.
  // setSearch will update that text when the user types.

  const [placeholder, setPlaceholder] = useState("");
  // Stores the animated placeholder text.
  // setPlaceholder updates it one character at a time as the animation runs.

  // Controll that dropdown is visible.
  const [isOpen, setIsOpen] = useState(false);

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
    <div className="relative w-full max-w-2xl">
      {/* Main search input */}
      <input
        type="search"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        onFocus={() => setIsOpen(true)}
        // TODO: Add onBlur to make it easier to "leave" the search bar
        placeholder={`Search ${placeholder}...`}
        className="w-full rounded-full border border-gray-200 px-5 py-3 text-sm transition outline-none focus:border-gray-400"
      />

      {/* Dropdown visible when true. */}
      {isOpen && (
        <div className="absolute top-full left-0 z-50 mt-2 w-full rounded-xl border border-gray-200 bg-white p-4 shadow-lg dark:border-zinc-700 dark:bg-zinc-900">
          <p className="mb-3 text-sm font-semibold text-gray-500 dark:text-zinc-400">
            Trending searches
          </p>

          {/* Display suggestions in dropdown. */}
          {suggestions.map((suggestion) => (
            <button
              key={suggestion}
              type="button"
              onClick={() => {
                setSearch(suggestion);
                setIsOpen(false);
              }}
              className="block w-full rounded-lg px-3 py-2 text-left text-sm text-gray-900 hover:bg-gray-100 dark:text-white dark:hover:bg-zinc-800"
            >
              {suggestion}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default Search;

// Add trending search suggestions
// Initially they can be manually defined in a simple array

// TODO: Add recent articles.
// Later, retrieve the latest articles from Prisma

// TODO: Add recent authors
// Later, retrieve authors from Prisma

// TODO: Add search results
// Later, send the search query to an API route that searches articles and authors in Prisma
