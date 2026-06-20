const express = require('express');
const cors = require('cors');
require('dotenv').config();

const giftRoutes = require('./routes/giftRoutes');
const searchRoutes = require('./routes/searchRoutes');
const authRoutes = require('./routes/authRoutes');

const app = express();

app.use(cors());
app.use(express.json());

// Task 5: routes serving /api/gifts and /api/gifts/:id
app.use('/api/gifts', giftRoutes);

// Task 7: route serving /api/search
app.use('/api/search', searchRoutes);

app.use('/api/auth', authRoutes);

app.get('/', (req, res) => {
  res.send('GiftLink backend is running');
});

module.exports = app;
