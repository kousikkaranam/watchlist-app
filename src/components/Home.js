import React, { useState } from 'react';
import { useHistory } from 'react-router-dom'; // Import useHistory from react-router-dom
import SearchBar from './SearchBar'; // Import SearchBar component

function Home() {
  const [query, setQuery] = useState('');
  const history = useHistory(); // Initialize useHistory

  const handleSearch = () => {
    history.push(`/search?q=${query}`);
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>Welcome to Movie Watchlist</h1>
      <p>Discover and track your favorite movies, series, and anime.</p>
      <div>
        <nav style={{ display: 'flex', justifyContent: 'center' }}>
          <div style={{ marginRight: '20px' }}>
            <select>
              <option value="movies">Movies</option>
              <option value="series">Series</option>
              <option value="anime">Anime</option>
            </select>
          </div>
          <div>
            <select>
              <option value="action">Action</option>
              <option value="comedy">Comedy</option>
              <option value="drama">Drama</option>
              <option value="fantasy">Fantasy</option>
            </select>
          </div>
          <div style={{ marginLeft: '20px' }}>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search for movies, series, or anime"
              style={{ padding: '5px', marginRight: '10px', borderRadius: '5px', border: '1px solid #ccc' }}
            />
            <button onClick={handleSearch} style={{ padding: '5px 10px', borderRadius: '5px', background: '#007bff', color: '#fff', border: 'none', cursor: 'pointer' }}>Search</button>
          </div>
        </nav>
      </div>
      <div style={{ marginTop: '50px' }}>
        <h2>Featured Movies</h2>
        {/* Add your featured movie section here */}
      </div>
      {/* Render SearchBar component */}
    </div>
  );
}

export default Home;
