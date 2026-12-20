import mongoose from 'mongoose';
import { logger } from '../middleware/logger.js';

export const connectMongoDB = async () => {
  try {
    const mongoUrl = process.env.MONGO_URL;
    await mongoose.connect(mongoUrl);
    logger.logger.info('✅ MongoDB connection established successfully');
  } catch (error) {
    logger.logger.error({ err: error }, '❌ Failed to connect to MongoDB');
    process.exit(1); // аварійне завершення програми
  }
};
