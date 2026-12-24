import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';
import errorRoutes from './routes/errors.js';

await mongoose.connect(process.env.MONGODB_URI);
console.log('MongoDB connected');

const app = express();
app.use(express.json({ limit: '50kb' }));
app.get('/api/health', (req, res) => res.json({ ok: true }));
app.use('/api/errors', errorRoutes);

// Central error handler: keep this after the routes
app.use((err, req, res, next) => {
  if (err.code === 11000) return res.status(409).json({ message: 'This error is already saved' });
  if (err.name === 'ValidationError') return res.status(400).json({ message: err.message });
  if (err.status < 500) return res.status(err.status).json({ message: 'Invalid request' });
  console.error(err);
  res.status(500).json({ message: 'Something went wrong' });
});

app.listen(process.env.PORT, (err) => {
  if (err) throw err;
  console.log(`Server on port ${process.env.PORT}`);
});