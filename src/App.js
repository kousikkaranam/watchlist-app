import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import SearchResults from './components/SearchResults'; // Import SearchResults component
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <Switch>
          <Route path="/" exact component={Home} />
          <Route path="/categories" component={CategoriesByGenre} />

          <Route path="/search" component={SearchResults} /> {/* Add route for search results page */}
        </Switch>
      </div>
    </Router>
  );
}

export default App;
