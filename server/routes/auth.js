import express from 'express';
import User from '../models/User.js';

const router = express.Router();

// Signup route
router.post('/signup', async (req, res) => {
  const { username, email, password, role } = req.body;
  try {
    const user = await User.create({ username, email, password, role });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Login route
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email, password });
    if (!user) return res.status(401).json({ message: 'Invalid credentials' });

    res.json({ username: user.username, role: user.role, id: user._id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


router.get('/users/employees', async (req, res) => {
  try {
    const employees = await User.find({ role: 'employee' }).select('username _id');
    res.json(employees);
    console.log(employees);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});



export default router;
