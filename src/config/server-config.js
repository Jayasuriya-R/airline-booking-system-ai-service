const dotenv = require('dotenv');

dotenv.config();

module.exports = {
  PORT: process.env.PORT || 3000,
  NODE_ENV: process.env.NODE_ENV || 'development',
  API_KEY: process.env.API_KEY,
  CLUSTER_ENDPOINT: process.env.CLUSTER_ENDPOINT,
  GEMINI_API_KEY: process.env.GEMINI_API_KEY,
  QDRANT_COLLECTION: process.env.QDRANT_COLLECTION || 'airline_booking_system'
};
