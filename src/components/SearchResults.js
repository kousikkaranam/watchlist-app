import React, { useState, useEffect } from 'react';
import axios from 'axios';

function SearchResults({ location }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);

  useEffect(() => {
    // Extract search query from location props
    const query = new URLSearchParams(location.search).get('q');
    setSearchQuery(query);

    const fetchSearchResults = async () => {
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

    if (query) {
      fetchSearchResults();
    }
  }, [location.search]);

  return (
    <div>
      <h1>Search Results for "{searchQuery}"</h1>
      <ul>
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

export default SearchResults;
