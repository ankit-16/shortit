import express from 'express';
import { Request, Response, NextFunction } from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import helmet from 'helmet';
import cors from 'cors';

import shortenRouter from './routes/shorten';
import redirectRouter from './routes/redirect';
import statsRouter from './routes/stats';

dotenv.config();

if (!process.env.MONGO_URI) {
  throw new Error('MONGO_URI is required');
}

const app = express();
app.use(express.json());
app.use(helmet());
app.use(cors());

app.use('/api/shorten', shortenRouter);
app.use('/r', redirectRouter);
app.use('/api/stats', statsRouter);


app.use((
    err: Error, 
    req: Request, 
    res: Response, 
    next: NextFunction ) => {
  console.error(err);
  res.status(500).json({ error: 'Internal Server Error' });
});

const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI;

async function startServer() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('MongoDB connected');

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });

  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

startServer();