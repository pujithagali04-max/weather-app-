import React, { useContext } from 'react';
import { WeatherContext } from './WeatherContext';

const WeatherDisplay = () => {
  const weatherData = useContext(WeatherContext);

  if (!weatherData) {
    return <p>Loading weather data...</p>;
  }

  return (
    <div style={styles.card}>
      <h2>Weather Info</h2>
      <p><strong>City:</strong> {weatherData.city}</p>
      <p><strong>Temperature:</strong> {weatherData.temperature}°C</p>
    </div>
  );
};

const styles = {
  card: {
    border: '2px solid #4CAF50',
    borderRadius: '12px',
    padding: '20px',
    margin: '20px',
    width: '250px',
    textAlign: 'center',
    backgroundColor: '#e8f5e9',
  },
};

export default WeatherDisplay;
