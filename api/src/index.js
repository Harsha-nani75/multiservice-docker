// api/src/index.js
const express = require('express');
const mongoose = require('mongoose');
const { createClient } = require('redis');

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://mongo:27017/testdb';
const REDIS_URL = process.env.REDIS_URL || 'redis://redis:6379';
const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret';

app.get('/info', (req, res) => {
  res.json({ service: 'api', timestamp: new Date().toISOString() });
});

app.get('/health', (req, res) => res.sendStatus(200));

async function start() {
  // Connect to MongoDB
  try {
    await mongoose.connect(MONGO_URI, { dbName: 'appdb' });
    console.log('Connected to MongoDB');
  } catch (err) {
    console.error('MongoDB connection error:', err.message);
  }

  // Connect to Redis
  try {
    const redisClient = createClient({ url: REDIS_URL });
    redisClient.on('error', (err) => console.error('Redis Client Error', err));
    await redisClient.connect();
    console.log('Connected to Redis');
    // store sample key
    await redisClient.set('api:started', new Date().toISOString());
  } catch (err) {
    console.error('Redis connection error:', err.message);
  }

  app.listen(PORT, () => {
    console.log(`API listening on port ${PORT}`);
  });
}

start().catch(console.error);
