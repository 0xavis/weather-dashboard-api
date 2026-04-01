# Weather Dashboard API

A simple internal API service that fetches weather data and forecasts.

## Setup

```bash
npm install
cp .env.example .env
# Add your OpenWeatherMap API key to .env
npm start
```

## Endpoints

- `GET /api/weather?city=London` — Current weather
- `GET /api/forecast?city=London&days=3` — Forecast
- `GET /health` — Health check
