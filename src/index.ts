import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import shortenRouter from './routes/shorten';
import redirectRouter from './routes/redirect';
import statsRouter from './routes/stats';

dotenv.config();

const app = express();
app.use(express.json());

app.use('/api/shorten', shortenRouter);
app.use('/', redirectRouter);
app.use('/api/stats', statsRouter);

const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI || '';

mongoose.connect(MONGO_URI).then(() => {
  console.log('MongoDB connected');
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}).catch(err => console.error(err));