import { useEffect, useState } from "react";
import { CloudSun, Droplets, Gauge, Wind } from "lucide-react";
import { fallbackWeather } from "../data/fallbackData.js";
import { fetchCurrentWeather } from "../services/apiServices.js";

export default function WeatherWidget() {
  const [weather, setWeather] = useState(fallbackWeather);
  const [status, setStatus] = useState("Demo weather");

  useEffect(() => {
    const apiKey = import.meta.env.VITE_OPENWEATHER_API_KEY;
    fetchCurrentWeather(import.meta.env.VITE_DEFAULT_CITY || "Bengaluru", apiKey)
      .then((data) => {
        setWeather(data);
        setStatus("Live weather");
      })
      .catch(() => setStatus("Demo weather"));
  }, []);

  return (
    <section className="widget weather-widget">
      <div className="widget-title">
        <CloudSun size={22} />
        <div>
          <p className="eyebrow">{status}</p>
          <h2>{weather.name}</h2>
        </div>
      </div>
      <div className="temperature">{Math.round(weather.main.temp)}&deg;C</div>
      <p className="condition">{weather.weather[0].description}</p>
      <div className="metric-grid">
        <span><Droplets size={16} /> {weather.main.humidity}%</span>
        <span><Gauge size={16} /> {weather.main.pressure} hPa</span>
        <span><Wind size={16} /> {weather.wind.speed} m/s</span>
      </div>
    </section>
  );
}
