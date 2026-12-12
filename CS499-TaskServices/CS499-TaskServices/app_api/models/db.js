const mongoose = require('mongoose');

const dbURI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/cs499_tasks';

const connectDB = async () => {
  try {
    await mongoose.connect(dbURI);
    console.log(`MongoDB connected: ${dbURI}`);
  } catch (err) {
    console.error('MongoDB connection error:', err.message);
    process.exit(1);
  }
};

module.exports = connectDB;


