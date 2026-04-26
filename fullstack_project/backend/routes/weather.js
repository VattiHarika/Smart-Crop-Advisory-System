const express = require('express');
const axios = require('axios');
const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const { lat, lon, city } = req.query;
    
    // Mock weather data if API key is not present
    if (!process.env.WEATHER_API_KEY) {
      return res.json({
        temp: 28,
        condition: 'Sunny',
        humidity: 60,
        windSpeed: 12,
        location: city || 'Local Farm'
      });
    }

    // Actual API Call (Assuming OpenWeatherMap)
    let url = '';
    if (lat && lon) {
      url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${process.env.WEATHER_API_KEY}&units=metric`;
    } else if (city) {
      url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${process.env.WEATHER_API_KEY}&units=metric`;
    } else {
      return res.status(400).json({ msg: 'Please provide lat/lon or city' });
    }

    const response = await axios.get(url);
    res.json({
      temp: response.data.main.temp,
      condition: response.data.weather[0].main,
      humidity: response.data.main.humidity,
      windSpeed: response.data.wind.speed,
      location: response.data.name
    });

  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error');
  }
});

module.exports = router;
