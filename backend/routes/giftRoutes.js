const express = require('express');
const router = express.Router();
const connectToDatabase = require('../db');

// Task 5: GET /api/gifts - list all gift items
router.get('/', async (req, res) => {
  try {
    const db = await connectToDatabase();
    const collection = db.collection('gifts');
    const gifts = await collection.find({}).toArray();
    res.json(gifts);
  } catch (e) {
    console.error('Error fetching gifts:', e);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// Task 5: GET /api/gifts/:id - single gift item details
router.get('/:id', async (req, res) => {
  try {
    const db = await connectToDatabase();
    const collection = db.collection('gifts');
    const gift = await collection.findOne({ id: req.params.id });
    if (!gift) {
      return res.status(404).json({ error: 'Gift not found' });
    }
    res.json(gift);
  } catch (e) {
    console.error('Error fetching gift:', e);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// POST /api/gifts/:id/comments - add a comment to a gift item
router.post('/:id/comments', async (req, res) => {
  try {
    const db = await connectToDatabase();
    const collection = db.collection('gifts');
    const { comment } = req.body;

    const result = await collection.updateOne(
      { id: req.params.id },
      { $push: { comments: { comment, date: new Date() } } }
    );

    if (result.matchedCount === 0) {
      return res.status(404).json({ error: 'Gift not found' });
    }
    res.status(200).json({ message: 'Comment added' });
  } catch (e) {
    console.error('Error adding comment:', e);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

module.exports = router;
