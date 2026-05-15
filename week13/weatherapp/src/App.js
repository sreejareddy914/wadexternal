import React, { useState } from "react";
import { getCurrentWeather, getForecast } from "./services/weatherService";
import "./App.css";
import WeatherDisplay from "./components/WeatherDisplay";
import WeatherChart from "./components/WeatherChart";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [history, setHistory] = useState(null);

  const handleSearch = async () => {
    try {
      const current = await getCurrentWeather(city);
      setWeather(current);

      // ✅ USE FORECAST (NOT historical)
      const forecast = await getForecast(city);

      // forecast.list contains array data
      setHistory(forecast.list);

    } catch (error) {
      console.error(error);
    }
  };

  return (
  <div className="container">
    <h1>Weather App 🌤️</h1>

    <input
      type="text"
      placeholder="Enter city"
      onChange={(e) => setCity(e.target.value)}
    />
    <button onClick={handleSearch}>Search</button>

    {/* NEW LAYOUT */}
    <div className="dashboard">
      
      <div className="weather-card">
        <WeatherDisplay weather={weather} />
      </div>

      <div className="chart-container">
        <WeatherChart data={history} />
      </div>

    </div>
  </div>
);
}


export default App;