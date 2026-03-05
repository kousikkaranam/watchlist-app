import React, { useState } from 'react';
import { Link, useHistory } from 'react-router-dom'; // Import Link and useHistory from react-router-dom

function Navbar() {
  const [query, setQuery] = useState('');
  const history = useHistory(); // Initialize useHistory

  const handleSearch = () => {
    // Navigate to the search results page with the search query as a parameter
    history.push(`/search?q=${query}`);
  };

  return (
    <nav className="navbar">
      <div className="nav-items">
        <Link to="/">Home</Link>
        <Link to="/categories">Categories by Genre</Link>
        <Link to="/movies">Movies</Link>
        <Link to="/series">Series</Link>
        <Link to="/anime">Anime</Link>
      </div>
      <div className="search-bar">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for movies, series, or anime"
        />
        <button onClick={handleSearch}>Search</button>
      </div>
    </nav>
  );
}

export default Navbar;
