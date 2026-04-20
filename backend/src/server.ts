import dotenv from 'dotenv';
dotenv.config({ quiet: true });

import app from './app.js';
import connectToMongoDB from './config/database.js';

const PORT = process.env.PORT || 3000;

const startServer = async () => {
  try {
    await connectToMongoDB();
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();
