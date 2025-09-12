import mongoose from 'mongoose';

const WorkLogSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  date: { type: String, required: true },
  note: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

const WorkLog = mongoose.model('WorkLog', WorkLogSchema);
export default WorkLog;