import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import UserModel from './models/User.js';
import TaskModel from './models/Task.js';
import authRoutes from './routes/auth.js';
import taskRoutes from './routes/tasks.js';
import workLogRoutes from './routes/worklogs.js';

import dotenv from 'dotenv';

if (process.env.NODE_ENV !== 'production') {
  dotenv.config();
}

const app = express();

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static('server/uploads'));

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => console.log(" Connected to MongoDB"))
  .catch(err => console.error(" MongoDB connection error:", err));


app.post('/signup', async (req, res) => {
  const { username, email, password, role } = req.body;

  try {
    const newUser = await UserModel.create({ username, email, password, role });
    res.status(201).json(newUser); // Send back the created user
  } catch (err) {
    res.status(500).json({ message: 'Error creating user', error: err.message });
  }
});



app.post('/login', async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await UserModel.findOne({ email });
    if (!user) return res.status(400).json({ message: 'User not found' });

    if (user.password !== password) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    res.status(200).json({
      message: 'Login successful',
      user: {
        _id: user._id,
        username: user.username,
        email: user.email,
        role: user.role, 
      }
    });

  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err });
  }
});


app.post('/api/tasks', async (req, res) => {
  const { title, assignTo, category, description, status, dueDate } = req.body;

  try {
    const task = new TaskModel({
      title,
      assignTo,
      category,
      description,
      status,
      dueDate
    });
    await task.save();
    res.status(201).json(task);
  } catch (err) {
    res.status(500).json({ message: 'Error creating task', error: err });
  }
});

app.use('/auth', authRoutes);
app.use('/tasks', taskRoutes);
app.use('/worklogs', workLogRoutes);


app.listen(3001, () => {
  console.log(' Server running on port 3001');
});
