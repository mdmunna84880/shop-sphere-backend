import dotenv from 'dotenv';
import app from './app';
import connectDB from './config/db';

// Load env variables
dotenv.config();

const PORT = process.env.PORT || 8080;

// Connect to Database first, then start server
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
  });
});