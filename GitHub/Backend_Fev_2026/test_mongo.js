require('dotenv').config();
const mongoose = require('mongoose');

const MONGODB_USER = process.env.MONGODB_USER;
const MONGODB_PASSWORD = process.env.MONGODB_PASSWORD;
const MONGODB_CLUSTER = process.env.MONGODB_CLUSTER;
const MONGODB_URI = `mongodb+srv://${MONGODB_USER}:${encodeURIComponent(MONGODB_PASSWORD)}@${MONGODB_CLUSTER}/?retryWrites=true&w=majority&appName=backendPetFoodTN`;

console.log('Testing connection to:', MONGODB_URI.replace(/:(.+)@/, ':****@'));

mongoose.connect(MONGODB_URI, {
  serverSelectionTimeoutMS: 5000,
}).then(() => {
  console.log(' Connected successfully');
  return mongoose.connection.close();
}).catch((err) => {
  console.log('Connection failed:', err.message);
  process.exit(1);
});