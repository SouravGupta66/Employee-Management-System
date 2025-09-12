import express from 'express';
import WorkLog from '../models/WorkLog.js';

const router = express.Router();

// ✅ POST: Create a new work log
router.post('/', async (req, res) => {
  try {
    const newLog = await WorkLog.create(req.body);
    res.status(201).json(newLog);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ GET: Fetch all logs by user (sorted by date desc)
router.get('/user/:userId', async (req, res) => {
  try {
    const logs = await WorkLog.find({ userId: req.params.userId }).sort({ date: -1 });
    res.json(logs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;