require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/smartcrop', {
  serverSelectionTimeoutMS: 2000,
})
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.log('MongoDB connection error (will continue without DB): ', err.message));

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/weather', require('./routes/weather'));
app.use('/api/market', require('./routes/market'));
app.use('/api/chat', require('./routes/chat'));
app.use('/api/disease', require('./routes/disease'));

// Basic route
app.get('/', (req, res) => {
  res.json({ message: 'Smart Crop API is running' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
