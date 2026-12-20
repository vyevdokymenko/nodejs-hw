import mongoose from 'mongoose';
import { appLogger } from '../middleware/logger.js';

export const connectMongoDB = async () => {
  try {
    const mongoUrl = process.env.MONGO_URL;
    await mongoose.connect(mongoUrl);
    appLogger.info('✅ MongoDB connection established successfully');
  } catch (error) {
    appLogger.error({ err: error }, '❌ Failed to connect to MongoDB');
    process.exit(1); // аварійне завершення програми
  }
};
