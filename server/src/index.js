import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';

await mongoose.connect(process.env.MONGODB_URI);
console.log('MongoDB connected');

const app = express();
app.use(express.json({ limit: '50kb' }));
app.get('/api/health', (req, res) => res.json({ ok: true }));

app.listen(process.env.PORT, (err) => {
  if (err) throw err;
  console.log(`Server on port ${process.env.PORT}`);
});