import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const router = Router();
const sign = (user) => jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '1d' });

// Validate input for both register and login
router.use((req, res, next) => {
  const { username, password } = req.body ?? {};
  if (typeof username !== 'string' || !username.trim() ||
      typeof password !== 'string' || password.length < 8 || password.length > 72) {
    return res.status(400).json({ message: 'Enter a username and a password of 8 to 72 characters' });
  }
  next();
});

router.post('/register', async (req, res) => {
  const username = req.body.username.trim().toLowerCase();
  if (await User.exists({ username })) {
    return res.status(409).json({ message: 'Username is taken' });
  }
  const user = await User.create({ username, passwordHash: await bcrypt.hash(req.body.password, 10) });
  res.status(201).json({ token: sign(user) });
});

router.post('/login', async (req, res) => {
  const user = await User.findOne({ username: req.body.username.trim().toLowerCase() });
  if (!user || !(await bcrypt.compare(req.body.password, user.passwordHash))) {
    return res.status(401).json({ message: 'Wrong username or password' });
  }
  res.json({ token: sign(user) });
});

export default router;