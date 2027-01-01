import mongoose from 'mongoose';
const { Schema, model } = mongoose;

export const User = model('User', new Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true, match: /^\S+@\S+\.\S+$/ },
  password: { type: String, required: true }
}));

export const Session = model('StudySession', new Schema({
  subject: { type: String, required: true, trim: true },
  topic: { type: String, required: true, trim: true },
  studyDate: { type: Date, required: true },
  duration: { type: Number, required: true, min: [1, 'Duration must be greater than 0'] },
  reminderTime: { type: String, required: true, match: /^([01]\d|2[0-3]):[0-5]\d$/ },
  status: { type: String, enum: ['Pending', 'Completed'], default: 'Pending' },
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true }
}));
