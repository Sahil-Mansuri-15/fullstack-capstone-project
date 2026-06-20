// Fallback importer (use this only if you don't have the `mongoimport` CLI installed).
// Preferred approach for Task 3 is the mongoimport command shown in README.md.
require('dotenv').config({ path: require('path').resolve(__dirname, '../../.env') });
const fs = require('fs');
const path = require('path');
const { MongoClient } = require('mongodb');

async function run() {
  const url = process.env.MONGO_URL;
  const dbName = process.env.MONGO_DB || 'giftdb';
  const client = new MongoClient(url);

  try {
    await client.connect();
    const db = client.db(dbName);
    const collection = db.collection('gifts');

    const filePath = path.join(__dirname, 'gifts.json');
    const data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));

    await collection.deleteMany({});
    const result = await collection.insertMany(data);

    console.log(`${result.insertedCount} document(s) imported successfully. 0 document(s) failed to import.`);
  } catch (e) {
    console.error('Import failed:', e);
    process.exitCode = 1;
  } finally {
    await client.close();
  }
}

run();
