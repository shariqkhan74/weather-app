import React, { useState } from "react";
import "./App.css";
import { WiDaySunny, WiCloud, WiRain, WiSnow, WiThunderstorm } from "react-icons/wi";

const API_KEY = "Your_Secret_Key";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [error, setError] = useState("");

  const fetchWeather = async () => {
    if (!city) return;
    try {
      setError("");
      const resWeather = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );
      const dataWeather = await resWeather.json();

      if (dataWeather.cod !== 200) {
        setWeather(null);
        setForecast([]);
        setError(dataWeather.message);
        return;
      }

      setWeather(dataWeather);

      const resForecast = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`
      );
      const dataForecast = await resForecast.json();

      // Pick one forecast per day (12:00 PM)
      const dailyForecast = dataForecast.list.filter((f) =>
        f.dt_txt.includes("12:00:00")
      );
      setForecast(dailyForecast);
    } catch (err) {
      setError("Failed to fetch weather data");
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") fetchWeather();
  };

  const getWeatherIcon = (main) => {
    switch (main) {
      case "Clouds": return <WiCloud size={50} />;
      case "Rain": return <WiRain size={50} />;
      case "Snow": return <WiSnow size={50} />;
      case "Thunderstorm": return <WiThunderstorm size={50} />;
      default: return <WiDaySunny size={50} />;
    }
  };

  return (
    <div className="app">
      <h1>🌤 Weather App</h1>
      <div className="search-box">
        <input
          type="text"
          placeholder="Enter city name..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyPress={handleKeyPress}
        />
        <button onClick={fetchWeather}>Get Weather</button>
      </div>

      {error && <p className="error">{error}</p>}

      {weather && (
        <div className="weather-card">
          <h2>{weather.name}, {weather.sys.country}</h2>
          <div className="icon">{getWeatherIcon(weather.weather[0].main)}</div>
          <p className="temp">{Math.round(weather.main.temp)}°C</p>
          <p className="desc">{weather.weather[0].description}</p>
          <div className="details">
            <p>Humidity: {weather.main.humidity}%</p>
            <p>Wind: {weather.wind.speed} m/s</p>
          </div>
        </div>
      )}

      {forecast.length > 0 && (
        <div className="forecast">
          {forecast.map((f) => (
            <div key={f.dt} className="forecast-card">
              <p>{new Date(f.dt_txt).toLocaleDateString("en-US", { weekday: "short" })}</p>
              <div className="icon">{getWeatherIcon(f.weather[0].main)}</div>
              <p>{Math.round(f.main.temp)}°C</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
