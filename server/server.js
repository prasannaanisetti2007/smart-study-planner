import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { User, Session } from './models.js';

const app = express();
app.use(cors({ origin: process.env.CLIENT_URL }));
app.use(express.json());

const reply = (res, user) => res.json({
  name: user.name,
  token: jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1d' })
});

app.post('/api/auth/register', async (req, res) => {
  const { name, email, password } = req.body;
  if (typeof password !== 'string' || password.length < 6)
    return res.status(400).json({ message: 'Password needs at least 6 characters' });
  const user = await User.create({ name, email, password: await bcrypt.hash(password, 10) });
  reply(res.status(201), user);
});

app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email: String(email).toLowerCase().trim() });
  if (!user || !(await bcrypt.compare(String(password), user.password)))
    return res.status(401).json({ message: 'Wrong email or password' });
  reply(res, user);
});

function auth(req, res, next) {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    req.userId = jwt.verify(token, process.env.JWT_SECRET).id;
    next();
  } catch {
    res.status(401).json({ message: 'Please log in again' });
  }
}

// Only these fields can be set by the client (never "user")
const pick = body => Object.fromEntries(
  ['subject', 'topic', 'studyDate', 'duration', 'reminderTime', 'status']
    .filter(k => body[k] !== undefined).map(k => [k, body[k]]));

const own = req => ({ _id: req.params.id, user: req.userId });
const missing = res => res.status(404).json({ message: 'Session not found' });

app.use('/api/sessions', auth);
app.get('/api/sessions', async (req, res) =>
  res.json(await Session.find({ user: req.userId }).sort({ studyDate: 1, reminderTime: 1 })));
app.post('/api/sessions', async (req, res) =>
  res.status(201).json(await Session.create({ ...pick(req.body), user: req.userId })));
app.get('/api/sessions/:id', async (req, res) => {
  const s = await Session.findOne(own(req));
  s ? res.json(s) : missing(res);
});
app.put('/api/sessions/:id', async (req, res) => {
  const s = await Session.findOne(own(req));
  if (!s) return missing(res);
  res.json(await s.set(pick(req.body)).save());
});
app.delete('/api/sessions/:id', async (req, res) => {
  const s = await Session.findOneAndDelete(own(req));
  s ? res.json({ message: 'Deleted' }) : missing(res);
});

app.use((err, req, res, next) => {
  if (err.code === 11000) return res.status(400).json({ message: 'Email already registered' });
  const bad = ['ValidationError', 'CastError'].includes(err.name);
  res.status(bad ? 400 : 500).json({ message: bad ? err.message : 'Server error' });
});

await mongoose.connect(process.env.MONGO_URI);
app.listen(process.env.PORT || 5000, () => console.log('API running'));
