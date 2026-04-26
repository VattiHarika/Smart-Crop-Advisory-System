const express = require('express');
const router = express.Router();

router.get('/', async (req, res) => {
  try {
    // Mock market price data for various crops
    const marketData = [
      { crop: 'Wheat', currentPrice: 24.5, trend: 'up', change: 1.2 },
      { crop: 'Rice', currentPrice: 18.2, trend: 'down', change: 0.5 },
      { crop: 'Corn', currentPrice: 15.0, trend: 'stable', change: 0 },
      { crop: 'Soybean', currentPrice: 32.1, trend: 'up', change: 2.3 },
      { crop: 'Cotton', currentPrice: 45.6, trend: 'up', change: 0.8 }
    ];

    res.json(marketData);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error');
  }
});

module.exports = router;
