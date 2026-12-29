"use client";

import { useState } from "react";

const Search = () => {
  const [search, setSearch] = useState("");

  return (
    <input
      value={search}
      onChange={(event) => setSearch(event.target.value)}
      placeholder="Search..."
    />
  );
};

export default Search;
