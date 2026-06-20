const express = require('express');
const router = express.Router();
const connectToDatabase = require('../db');

// Task 6: GET /api/search - filter items by name, category, condition
router.get('/', async (req, res) => {
  try {
    const db = await connectToDatabase();
    const collection = db.collection('gifts');

    const query = {};

    if (req.query.name && req.query.name.trim() !== '') {
      query.name = { $regex: req.query.name, $options: 'i' };
    }

    // filter results based on category
    if (req.query.category && req.query.category.trim() !== '') {
      query.category = req.query.category;
    }

    if (req.query.condition && req.query.condition.trim() !== '') {
      query.condition = req.query.condition;
    }

    if (req.query.age_years) {
      const ageYears = parseInt(req.query.age_years, 10);
      if (!Number.isNaN(ageYears)) {
        const cutoff = Math.floor(Date.now() / 1000) - ageYears * 365 * 24 * 60 * 60;
        query.date_added = { $gte: cutoff };
      }
    }

    const results = await collection.find(query).toArray();
    res.json(results);
  } catch (e) {
    console.error('Error searching gifts:', e);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

module.exports = router;
