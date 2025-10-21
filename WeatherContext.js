import React, { createContext, useState, useEffect } from 'react';

// Create a Context
export const WeatherContext = createContext();

export const WeatherProvider = ({ children }) => {
  const [weatherData, setWeatherData] = useState(null);

  useEffect(() => {
    // Mock fetch (simulate API call)
    const fetchWeather = async () => {
      try {
        // Normally you'd do: const res = await fetch('https://api.example.com/weather')
        // const data = await res.json()
        const data = {
          city: 'Hyderabad',
          temperature: 29,
        };

        // Simulate delay
        setTimeout(() => {
          setWeatherData(data);
          console.log('Weather data fetched successfully');
        }, 1000);
      } catch (error) {
        console.error('Error fetching weather:', error);
      }
    };

    fetchWeather();
  }, []);

  return (
    <WeatherContext.Provider value={weatherData}>
      {children}
    </WeatherContext.Provider>
  );
};
