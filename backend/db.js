require('dotenv').config();
const { MongoClient } = require('mongodb');

const url = process.env.MONGO_URL;
const dbName = process.env.MONGO_DB || 'giftdb';

let client;
let dbInstance = null;

// Task 4: connects to MongoDB using await client.connect()
async function connectToDatabase() {
  if (dbInstance) {
    return dbInstance;
  }
  if (!url) {
    throw new Error('MONGO_URL is not set. Add it to backend/.env (see .env.example).');
  }
  client = new MongoClient(url);
  await client.connect();
  dbInstance = client.db(dbName);
  console.log(`Connected to MongoDB database: ${dbName}`);
  return dbInstance;
}

module.exports = connectToDatabase;
