import mongoose from 'mongoose';

const taskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  assignTo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  category: String,
  description: String,
  status: {
    type: String,
    enum: ['new', 'active', 'completed', 'accepted', 'failed'],
    default: 'new'
  },
  
  dueDate: Date,
  createdAt: {
    type: Date,
    default: Date.now
  },
  file: String,
  comment: String

});

const TaskModel = mongoose.model('Task', taskSchema);

export default TaskModel;