import React from "react";

const WEATHER_CODES = {
  0: { label: "Clear sky", icon: "☀️" },
  1: { label: "Mainly clear", icon: "🌤️" },
  2: { label: "Partly cloudy", icon: "⛅" },
  3: { label: "Overcast", icon: "☁️" },
  45: { label: "Fog", icon: "🌫️" },
  48: { label: "Rime fog", icon: "🌫️" },
  51: { label: "Light drizzle", icon: "🌦️" },
  53: { label: "Moderate drizzle", icon: "🌦️" },
  55: { label: "Dense drizzle", icon: "🌧️" },
  61: { label: "Light rain", icon: "🌧️" },
  63: { label: "Moderate rain", icon: "🌧️" },
  65: { label: "Heavy rain", icon: "🌧️" },
  71: { label: "Light snow", icon: "❄️" },
  73: { label: "Moderate snow", icon: "❄️" },
  75: { label: "Heavy snow", icon: "❄️" },
  80: { label: "Rain showers", icon: "🌦️" },
  81: { label: "Heavy showers", icon: "🌧️" },
  82: { label: "Violent showers", icon: "⛈️" },
  95: { label: "Thunderstorm", icon: "⛈️" },
  96: { label: "Thunderstorm with hail", icon: "⛈️" },
  99: { label: "Severe storm", icon: "⛈️" },
};

function codeToLabel(code) {
  return WEATHER_CODES[code] || { label: "Unknown", icon: "❓" };
}

function getWeatherClass(weathercode, timeIso) {
  const thunderCodes = [95, 96, 99];
  const rainCodes = [51, 53, 55, 61, 63, 65, 80, 81];
  const snowCodes = [71, 73, 75];
  const clearCodes = [0];
  const partlyCodes = [1, 2];
  const overcastCodes = [3];

  const hour = (() => {
    try {
      const d = new Date(timeIso);
      if (!isNaN(d)) return d.getHours();
    } catch (e) {}
    return 12;
  })();

  const isNight = hour < 6 || hour >= 19;

  if (thunderCodes.includes(weathercode)) return isNight ? "thunder night" : "thunder";
  if (rainCodes.includes(weathercode)) return isNight ? "rain night" : "rain";
  if (snowCodes.includes(weathercode)) return isNight ? "snow night" : "snow";
  if (clearCodes.includes(weathercode)) return isNight ? "clear-night" : "sunny";
  if (partlyCodes.includes(weathercode)) return isNight ? "partly-night" : "partly";
  if (overcastCodes.includes(weathercode)) return "cloudy";

  return isNight ? "unknown-night" : "unknown";
}

export default function WeatherCard({ weather, place }) {
  const { temperature, windspeed, weathercode, time, humidity, latitude, longitude } = weather;
  const wc = codeToLabel(weathercode);
  const bgClass = getWeatherClass(weathercode, time);

  // ✅ Format date & time with a space between them
  const localTime = time.replace("T", " ");

  return (
    <section className={`card weather-${bgClass}`}>
      <div className="card-header">
        <div className="place">
          <h2>{place.name}{place.admin1 ? `, ${place.admin1}` : ""}</h2>
          <span className="country">{place.country}</span>
        </div>
        <div className="icon-large" title={wc.label}>
          <span className="emoji">{wc.icon}</span>
        </div>
      </div>

      <div className="card-body">
        <div className="main-stat">
          <div className="temp">{Math.round(temperature)}°C</div>
          <div className="desc">{wc.label}</div>
        </div>

        <div className="details">
          <div className="detail">
            <div className="k">Wind</div>
            <div className="v">{Math.round(windspeed)} m/s</div>
          </div>

          <div className="detail">
            <div className="k">Humidity</div>
            <div className="v">{humidity !== null ? `${Math.round(humidity)}%` : "—"}</div>
          </div>

          <div className="detail">
            <div className="k">Local time</div>
            <div className="v">{localTime}</div>
          </div>

          {/* ✅ Only show coordinate values, no text */}
          <div className="detail">
            <div className="k">Coordinates</div>
            <div className="v">{latitude.toFixed(2)}, {longitude.toFixed(2)}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
