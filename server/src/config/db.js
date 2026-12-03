import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { User } from '../models/User.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Explicitly resolve .env from server/ and root workspace
dotenv.config({ path: path.resolve(__dirname, '../../.env') });
dotenv.config({ path: path.resolve(__dirname, '../../../.env') });
dotenv.config();

// Mongoose event monitoring
mongoose.connection.on('connected', () => {
  console.log('[MongoDB] Connection established to database cluster.');
});
mongoose.connection.on('disconnected', () => {
  console.warn('[MongoDB] Connection lost. ReadyState:', mongoose.connection.readyState);
});
mongoose.connection.on('reconnected', () => {
  console.log('[MongoDB] Reconnected successfully to cluster.');
});
mongoose.connection.on('error', (err) => {
  console.error('[MongoDB] Runtime connection error:', err.message);
});

export const connectDB = async () => {
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/heritage360';
  try {
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 30000,
      socketTimeoutMS: 45000,
      maxPoolSize: 10,
    });
    console.log(`[MongoDB] Connected successfully: ${conn.connection.host}/${conn.connection.name}`);

    // Auto-seed if database is brand new / has 0 users
    try {
      const userCount = await User.countDocuments();
      if (userCount === 0) {
        console.log('[MongoDB] Empty database detected. Auto-seeding initial heritage data and demo accounts...');
        const { seedDatabase } = await import('../seeds/seed.js');
        // Pass false so it does NOT disconnect the running server!
        await seedDatabase(false);
      }
    } catch (seedErr) {
      console.log('[MongoDB] Note: Auto-seed skipped:', seedErr.message);
    }

    return conn;
  } catch (err) {
    console.error(`[MongoDB] Connection error: ${err.message}`);
    console.log('[MongoDB] Tip: Verify your MongoDB Atlas connection string in server/.env or ensure MongoDB is running locally.');
    return null;
  }
};

