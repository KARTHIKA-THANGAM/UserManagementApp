import React from "react";
import "./index.css";

const SearchBar = ({ search, setSearch }) => {
  return (
    <input
      type="text"
      className="search-bar"
      placeholder="Search users..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />
  );
};

export default SearchBar;
