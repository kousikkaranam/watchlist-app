// WelcomePage.js
import React from 'react';

function WelcomePage({ onNavigate }) {
  const handleNavigate = () => {
    onNavigate();
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '100px' }}>
      <h1>Welcome to My Watchlist!</h1>
      <button onClick={handleNavigate}>Enter</button>
    </div>
  );
}

export default WelcomePage;
