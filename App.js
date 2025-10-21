import React from 'react';
import { WeatherProvider } from './WeatherContext';
import WeatherDisplay from './WeatherDisplay';

function App() {
  return (
    <WeatherProvider>
      <div style={styles.app}>
        <h1>🌦️ Weather Notifier App</h1>
        <WeatherDisplay />
      </div>
    </WeatherProvider>
  );
}

const styles = {
  app: {
    fontFamily: 'Arial, sans-serif',
    textAlign: 'center',
    padding: '30px',
  },
};

export default App;
