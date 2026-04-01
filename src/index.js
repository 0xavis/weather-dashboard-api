const express = require("express");
const axios = require("axios");
const cors = require("cors");
const logger = require("./logger");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get("/api/weather", async (req, res) => {
  const { city } = req.query;

  if (!city) {
    return res.status(400).json({ error: "City parameter is required" });
  }

  try {
    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather`,
      {
        params: {
          q: city,
          appid: process.env.WEATHER_API_KEY,
          units: "metric",
        },
      }
    );

    const { main, weather, wind, name } = response.data;

    logger.info(`Weather fetched for ${name}`);

    res.json({
      city: name,
      temperature: main.temp,
      feels_like: main.feels_like,
      humidity: main.humidity,
      description: weather[0].description,
      wind_speed: wind.speed,
    });
  } catch (err) {
    logger.error(`Failed to fetch weather: ${err.message}`);
    res.status(502).json({ error: "Failed to fetch weather data" });
  }
});

app.get("/api/forecast", async (req, res) => {
  const { city, days = 5 } = req.query;

  if (!city) {
    return res.status(400).json({ error: "City parameter is required" });
  }

  try {
    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/forecast`,
      {
        params: {
          q: city,
          cnt: days * 8,
          appid: process.env.WEATHER_API_KEY,
          units: "metric",
        },
      }
    );

    logger.info(`Forecast fetched for ${city}`);
    res.json(response.data);
  } catch (err) {
    logger.error(`Failed to fetch forecast: ${err.message}`);
    res.status(502).json({ error: "Failed to fetch forecast data" });
  }
});

app.get("/health", (req, res) => {
  res.json({ status: "ok", uptime: process.uptime() });
});

app.listen(PORT, () => {
  logger.info(`Weather dashboard API running on port ${PORT}`);
});
