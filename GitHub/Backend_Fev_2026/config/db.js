const mongoose = require('mongoose');

const connectDB = async () => {
  // Build Atlas URI from env vars if MONGODB_URI not set
  if (!process.env.MONGODB_URI && process.env.MONGODB_USER && process.env.MONGODB_PASSWORD && process.env.MONGODB_CLUSTER) {
    process.env.MONGODB_URI = `mongodb+srv://${process.env.MONGODB_USER}:${encodeURIComponent(process.env.MONGODB_PASSWORD)}@${process.env.MONGODB_CLUSTER}/petfoodtn?retryWrites=true&w=majority&appName=backendPetFoodTN`;
  }

  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/petfoodtn', {
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
    });
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    return conn;
  } catch (error) {
    console.error(` MongoDB connection failed: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;

