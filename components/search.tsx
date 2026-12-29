"use client";

import { useState } from "react";

const Search = () => {
  // Store what the user types into the search Field
  const [search, setSearch] = useState("");

  // TODO: Add animated placeholder that cycles through suggestions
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
        placeholder="Search..."
        className="w-full rounded-full border border-gray-200 px-5 py-3 text-sm transition outline-none focus:border-gray-400"
      />
    </div>
  );
};

export default Search;

// 1. Basic search input and state.
// 2. Animated placeholder.
// 3. Dropdown visibility and styling.
// 4. Dark background overlay.
// 5. Recent searches.
// 6. Trending suggestions.
// 7. Recent articles and authors.
// 8. Actual Prisma search functionality
