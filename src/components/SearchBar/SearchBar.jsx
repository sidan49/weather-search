import React, { useState } from 'react';

export const SearchBar = ({ onSearch, isLoading }) => {
  const [cityInput, setCityInput] = useState('');

  const handleSearchClick = () => {
    if (cityInput.trim() !== '') {
      onSearch(cityInput.trim());
    }
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Enter') {
      handleSearchClick();
    }
  };

  return (
    <div className="search-container">
      <input
        type="text"
        className="search-input"
        placeholder="Enter city name..."
        value={cityInput}
        onChange={(e) => setCityInput(e.target.value)}
        onKeyDown={handleKeyDown}
        disabled={isLoading}
      />
      <button 
        className="search-button" 
        onClick={handleSearchClick}
        disabled={isLoading || cityInput.trim() === ''}
      >
        Search
      </button>
    </div>
  );
};
