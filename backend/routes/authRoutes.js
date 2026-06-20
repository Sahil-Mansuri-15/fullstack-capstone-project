const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const connectToDatabase = require('../db');

// Task 11: POST /api/auth/register
router.post('/register', async (req, res) => {
  try {
    const db = await connectToDatabase();
    const collection = db.collection('users');

    const { firstName, lastName, email, password } = req.body;

    // calls findOne to check whether the user already exists
    const existingUser = await collection.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ error: 'User already exists' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = {
      firstName,
      lastName,
      email,
      password: hashedPassword,
      createdAt: new Date(),
    };

    const result = await collection.insertOne(newUser);

    const payload = { user: { id: result.insertedId } };
    const authtoken = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '1h' });

    res.status(201).json({ authtoken, email, firstName, lastName });
  } catch (e) {
    console.error('Register error:', e);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// Task 11 / Task 10: POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const db = await connectToDatabase();
    const collection = db.collection('users');

    const { email, password } = req.body;

    // Task 11: calls the collection's findOne method to locate the current user
    const user = await collection.findOne({ email });
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const payload = { user: { id: user._id.toString() } };
    const authtoken = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '1h' });

    res.status(200).json({
      authtoken,
      userName: user.firstName,
      userEmail: user.email,
    });
  } catch (e) {
    console.error('Login error:', e);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// Task 11: PUT /api/auth/update - update user info
router.put('/update', async (req, res) => {
  try {
    const email = req.headers.email;
    if (!email) {
      return res.status(400).json({ error: 'Email is required in headers' });
    }

    const db = await connectToDatabase();
    const collection = db.collection('users');

    const existingUser = await collection.findOne({ email });
    if (!existingUser) {
      return res.status(404).json({ error: 'User not found' });
    }

    existingUser.firstName = req.body.name || existingUser.firstName;
    existingUser.updatedAt = new Date();

    await collection.updateOne({ email }, { $set: existingUser });

    const payload = { user: { id: existingUser._id.toString() } };
    const authtoken = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '1h' });

    res.status(200).json({ authtoken });
  } catch (e) {
    console.error('Update error:', e);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

module.exports = router;
