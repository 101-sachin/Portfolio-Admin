import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import routes from './routes/index.js';

dotenv.config({ quiet: true });

const app = express();

app.use(cors({
  origin: process.env.FE,
  credentials: true,
}));

app.use(express.json());

// Routes
app.use('/', routes);

app.get('/health', (req, res) => {
  res.send('Backend is healthy');
});

export default app;
