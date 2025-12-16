const express = require('express');
const fetch = require('node-fetch');
const router = express.Router();

/* GET HOME */
router.get('/', (req, res) => {
  res.render('index', {
    city: null,
    des: null,
    icon: null,
    temp: null,
    forecast: null,
    error: null
  });
});

/* POST CITY SEARCH */
router.post('/', async (req, res) => {
  const cityName = req.body.city;

  const currentUrl = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&units=metric&appid=${process.env.API_KEY}`;
  const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${cityName}&units=metric&appid=${process.env.API_KEY}`;

  try {
    const currentRes = await fetch(currentUrl);
    const currentData = await currentRes.json();

    if (currentData.cod !== 200) {
      return res.render('index', {
        city: null,
        des: null,
        icon: null,
        temp: null,
        forecast: null,
        error: 'City not found'
      });
    }

    const forecastRes = await fetch(forecastUrl);
    const forecastData = await forecastRes.json();

    const dailyForecast = forecastData.list.filter(item =>
      item.dt_txt.includes('12:00:00')
    );

    res.render('index', {
      city: `${currentData.name}, ${currentData.sys.country}`,
      des: currentData.weather[0].description,
      icon: currentData.weather[0].icon,
      temp: currentData.main.temp,
      forecast: dailyForecast,
      error: null
    });

  } catch (err) {
    res.render('index', {
      city: null,
      des: null,
      icon: null,
      temp: null,
      forecast: null,
      error: 'Something went wrong'
    });
  }
});

module.exports = router;

