import express from 'express';
import Task from '../models/Task.js';
import User from '../models/User.js';
import multer from 'multer';

const router = express.Router();

router.patch('/:taskId/accept', async (req, res) => {
  try {
    const task = await Task.findByIdAndUpdate(
      req.params.taskId,
      { status: 'accepted' },
      { new: true }
    );
    res.json(task);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/user/:userId', async (req, res) => {
  try {
    const tasks = await Task.find({ assignTo: req.params.userId });

    const now = new Date();

    const updates = tasks.map(async (task) => {
      if (
        task.status !== 'completed' &&
        task.status !== 'failed' &&
        new Date(task.dueDate) < now
      ) {
        task.status = 'failed';
        await task.save();
      }
    });

    await Promise.all(updates);

    const updatedTasks = await Task.find({ assignTo: req.params.userId }); // re-fetch updated

    res.json(updatedTasks);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


router.get('/users/summary', async (req, res) => {
  try {
    const tasks = await Task.find();
    const users = await User.find();

    const summary = []; 
    users.map((user) => {
      const userTasks = tasks.filter((task) => task.assignTo.equals(user._id));
      const newTask = userTasks[userTasks.length - 1]?.title || '';
      const active = userTasks.filter((t) => t.status === 'accepted').length;
      const completed = userTasks.filter((t) => t.status === 'completed').length;
      const failed = userTasks.filter((t) => t.status === 'failed').length;
      console.log(user.username, newTask, active, completed, failed);
      
      summary.push({
        username: user.username,
        newTask,
        active,
        completed,
        failed,
      });
    });
    console.log(summary);
    res.json(summary);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
router.patch('/:taskId/status', async (req, res) => {
  try {
    const { status } = req.body;
    const task = await Task.findByIdAndUpdate(
      req.params.taskId,
      { status },
      { new: true }
    );
    res.json(task);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'server/uploads'),
  filename: (req, file, cb) => cb(null, `${Date.now()}-${file.originalname}`)
});
const upload = multer({ storage });
router.post('/complete-with-file', upload.single('file'), async (req, res) => {
  try {
    

    const { taskId, comment } = req.body;
    const filePath = req.file?.path;

    const task = await Task.findByIdAndUpdate(taskId, {
      status: 'completed',
      file: filePath,
      comment,
    }, { new: true });

    res.json(task);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
