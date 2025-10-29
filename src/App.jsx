import React, { useState, useEffect } from "react";
import Search from "./components/Search";
import WeatherCard from "./components/WeatherCard";

function getWeatherBgClass(weathercode, timeIso) {
  // map codes to bg keys (similar to WeatherCard mapping)
  const thunderCodes = [95, 96, 99];
  const rainCodes = [51, 53, 55, 61, 63, 65, 80, 81, 82];
  const snowCodes = [71, 73, 75];
  const clearCodes = [0];
  const partlyCodes = [1, 2];
  const overcastCodes = [3, 45, 48];

  const hour = (() => {
    try {
      const d = new Date(timeIso);
      if (!isNaN(d)) return d.getHours();
    } catch (e) {}
    return 12;
  })();
  const isNight = hour < 6 || hour >= 19;

  if (thunderCodes.includes(weathercode)) return isNight ? "thunder-night" : "thunder";
  if (rainCodes.includes(weathercode)) return isNight ? "rain-night" : "rain";
  if (snowCodes.includes(weathercode)) return isNight ? "snow-night" : "snow";
  if (clearCodes.includes(weathercode)) return isNight ? "clear-night" : "sunny";
  if (partlyCodes.includes(weathercode)) return isNight ? "partly-night" : "partly";
  if (overcastCodes.includes(weathercode)) return "cloudy";
  return isNight ? "unknown-night" : "default";
}

function App() {
  const [query, setQuery] = useState("New Delhi");
  const [weather, setWeather] = useState(null);
  const [place, setPlace] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchWeatherFor(query);
    // cleanup body dataset on unmount
    return () => {
      try { document.body.dataset.weather = ""; } catch(e) {}
    };
    // eslint-disable-next-line
  }, []);

  async function fetchWeatherFor(city) {
    if (!city) return;
    setLoading(true);
    setError(null);
    setWeather(null);

    try {
      const geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=5&language=en&format=json`);
      if (!geoRes.ok) throw new Error("Failed to lookup city");
      const geoData = await geoRes.json();
      if (!geoData.results || geoData.results.length === 0) throw new Error("No matching location found.");

      const top = geoData.results[0];
      const { latitude, longitude, name, country, admin1 } = top;
      setPlace({ name, country, admin1 });

      const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&hourly=relativehumidity_2m&timezone=auto`;
      const wRes = await fetch(weatherUrl);
      if (!wRes.ok) throw new Error("Weather fetch failed");
      const wData = await wRes.json();

      const current = wData.current_weather || null;
      let humidity = null;
      if (wData.hourly && wData.hourly.time && wData.hourly.relativehumidity_2m) {
        const idx = wData.hourly.time.indexOf(current.time);
        if (idx >= 0) humidity = wData.hourly.relativehumidity_2m[idx];
      }

      const enriched = {
        ...current,
        humidity,
        latitude,
        longitude
      };

      setWeather(enriched);

      // set page background dataset attribute based on weather code and time
      const bgKey = getWeatherBgClass(current.weathercode, current.time);
      try {
        document.body.dataset.weather = bgKey; // e.g. "sunny", "rain-night", etc.
      } catch (e) {
        // ignore if SSR or restricted
      }
    } catch (err) {
      console.error(err);
      setError(err.message || "Unknown error");
    } finally {
      setLoading(false);
    }
  }

  function handleSearch(newQuery) {
    setQuery(newQuery);
    fetchWeatherFor(newQuery);
  }

  return (
    <div className="app">
      <header className="header">
        <h1>Weather Now</h1>
      </header>

      <main className="main">
        <Search onSearch={handleSearch} defaultValue={query} />

        {loading && <div className="status">Loading…</div>}
        {error && <div className="status error">Error: {error}</div>}
        {weather && place && <WeatherCard weather={weather} place={place} />}
        {!loading && !weather && !error && (
          <div className="hint">Search a city to view its current conditions.</div>
        )}
      </main>

      <footer className="footer">
        <small>Built by Ram Prakash Sharma ❤️</small>
      </footer>
    </div>
  );
}

export default App;
