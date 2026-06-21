import React, { useState } from 'react';
import { fetchWeatherData } from './services/weatherApi';
import { SearchBar } from './components/SearchBar/SearchBar';
import { WeatherDisplay } from './components/WeatherDisplay/WeatherDisplay';
import { LoadingSpinner } from './components/Feedback/LoadingSpinner';
import { ErrorMessage } from './components/Feedback/ErrorMessage';
import { ThemeToggle } from './components/ThemeToggle/ThemeToggle';

function App() {
  const [weatherData, setWeatherData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = async (cityName) => {
    setIsLoading(true);
    setError('');
    setWeatherData(null);
    
    try {
      const data = await fetchWeatherData(cityName);
      setWeatherData(data);
    } catch (err) {
      setError(err.message || 'An unexpected error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="app-container">
      <header className="header">
        <h1>Weather Search</h1>
        <ThemeToggle />
      </header>
      <main>
        <SearchBar onSearch={handleSearch} isLoading={isLoading} />
        {isLoading && <LoadingSpinner />}
        {error && <ErrorMessage message={error} />}
        {weatherData && !isLoading && !error && (
          <WeatherDisplay data={weatherData} />
        )}
      </main>
    </div>
  );
}

export default App;
