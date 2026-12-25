import { Router } from 'express';
import ErrorEntry from '../models/ErrorEntry.js';
import { fingerprint, maskSecrets } from '../utils/fingerprint.js';

const router = Router();
const isText = (v) => typeof v === 'string' && v.trim().length > 0;

// Check whether this error has been solved before
router.post('/match', async (req, res) => {
  const { errorText } = req.body ?? {};
  if (!isText(errorText)) return res.status(400).json({ message: 'errorText is required' });

  // $inc is atomic, so two checks at the same moment are both counted
  const entry = await ErrorEntry.findOneAndUpdate(
    { fingerprint: fingerprint(errorText) },
    { $inc: { seenCount: 1 } },
    { returnDocument: 'after', timestamps: false }
  );
  res.json({ found: Boolean(entry), entry });
});

// Save a new error with its cause and fix
router.post('/', async (req, res) => {
  const { errorText, cause, fix } = req.body ?? {};
  if (![errorText, cause, fix].every(isText)) {
    return res.status(400).json({ message: 'errorText, cause and fix are required' });
  }

  const entry = await ErrorEntry.create({
    fingerprint: fingerprint(errorText),
    errorText: maskSecrets(errorText),
    cause: maskSecrets(cause),
    fix: maskSecrets(fix),
  });
  res.status(201).json(entry);
});

// Search saved errors
router.get('/', async (req, res) => {
  const q = typeof req.query.q === 'string' ? req.query.q : '';
  const pattern = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
  const entries = await ErrorEntry.find({
    $or: [{ errorText: pattern }, { cause: pattern }, { fix: pattern }],
  }).sort({ createdAt: -1 }).limit(20);
  res.json(entries);
});

export default router;