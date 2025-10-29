# Weather Now (React + Vite)

Simple weather app that fetches current weather for any city using Open-Meteo.

## Features
- Search by city name (geocoding via Open-Meteo).
- Current temperature, wind speed, humidity, weather description, and local time.
- Responsive layout and simple CSS (no Tailwind).

## Requirements
- Node 18+ recommended
- npm

## Install & Run
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start dev server:
   ```bash
   npm run dev
   ```
3. Open the URL printed by Vite (usually `http://localhost:5173`).

## Build for production
```bash
npm run build
npm run preview
```

## Notes
- Uses Open-Meteo public APIs (no key required).
- If you want to show additional metrics (pressure, more hourly/daily data), adjust the `forecast` query parameters in `App.jsx`.
