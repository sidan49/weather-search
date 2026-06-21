import React from 'react';

export const WeatherDisplay = ({ data }) => {
  if (!data) return null;

  const formattedTime = new Date(data.time + 'Z').toLocaleString([], {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  return (
    <div className="weather-card">
      <div className="weather-header">
        <h2 className="weather-city">{data.city}</h2>
        <div className="weather-temp">{Math.round(data.temperature)}°C</div>
      </div>
      <div className="weather-grid">
        <div className="weather-item">
          <span className="weather-label">Condition</span>
          <span className="weather-value">{data.condition}</span>
        </div>
        <div className="weather-item">
          <span className="weather-label">Wind Speed</span>
          <span className="weather-value">{data.windSpeed} km/h</span>
        </div>
        <div className="weather-item" style={{ gridColumn: 'span 2' }}>
          <span className="weather-label">Time of Observation</span>
          <span className="weather-value">{formattedTime}</span>
        </div>
      </div>
    </div>
  );
};
