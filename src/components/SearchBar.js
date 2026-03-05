// SearchBar.js

import React, { useState } from 'react';
import axios from 'axios';
import './styles.css'; // Import CSS file

function SearchBar() {
  const [query, setQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);

  const handleSearch = async () => {
    try {
      const response = await axios.get('https://imdb8.p.rapidapi.com/auto-complete', {
        params: { q: query },
        headers: {
          'X-RapidAPI-Key': 'e2ae95a331msh630efecba8a77f3p19b168jsnfa710845058e',
          'X-RapidAPI-Host': 'imdb8.p.rapidapi.com'
        }
      });
      setSearchResults(response.data.d);
    } catch (error) {
      console.error('Error fetching search results:', error);
    }
  };

  return (
    <div className="search-bar-container">
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search for movies, series, or anime"
      />
      <button onClick={handleSearch}>Search</button>
      <ul className="search-results">
        {searchResults.map((result, index) => (
          <li key={index}>
            <div>
              <img src={result.i && result.i.imageUrl} alt={result.l} />
              <p>{result.l}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default SearchBar;
