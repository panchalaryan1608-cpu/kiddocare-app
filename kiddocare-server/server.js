import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json({ limit: '15mb' }));

mongoose
  .connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/kiddocare')
  .then(() => console.log('MongoDB Connected for Multi-Device Sync'))
  .catch((err) => console.error('MongoDB Error:', err));

const ParentAccountSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true },
    parentName: { type: String, required: true },
    babyName: { type: String, default: 'Anuj' },
    dashboardData: { type: mongoose.Schema.Types.Mixed, default: null }
  },
  { timestamps: true }
);

const ParentAccount = mongoose.model('ParentAccount', ParentAccountSchema);

app.post('/api/auth/signup', async (req, res) => {
  try {
    const { parentName, email, password, babyName, initialData } = req.body;
    const existing = await ParentAccount.findOne({ email: email.toLowerCase() });
    if (existing) {
      return res.status(400).json({ message: 'Email already registered. Please Login.' });
    }
    const account = await ParentAccount.create({
      parentName,
      email: email.toLowerCase(),
      password,
      babyName: babyName || 'Anuj',
      dashboardData: initialData
    });
    res.json({
      user: { parentName: account.parentName, email: account.email, babyName: account.babyName },
      data: account.dashboardData
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const account = await ParentAccount.findOne({ email: email.toLowerCase() });
    if (!account || account.password !== password) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }
    res.json({
      user: { parentName: account.parentName, email: account.email, babyName: account.babyName },
      data: account.dashboardData
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.get('/api/sync/:email', async (req, res) => {
  try {
    const account = await ParentAccount.findOne({ email: req.params.email.toLowerCase() });
    if (!account) return res.status(404).json({ message: 'Account not found' });
    res.json({ data: account.dashboardData, updatedAt: account.updatedAt });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.put('/api/sync/:email', async (req, res) => {
  try {
    const { dashboardData } = req.body;
    const account = await ParentAccount.findOneAndUpdate(
      { email: req.params.email.toLowerCase() },
      { $set: { dashboardData } },
      { new: true }
    );
    if (!account) return res.status(404).json({ message: 'Account not found' });
    res.json({ ok: true, updatedAt: account.updatedAt });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

const PORT = process.env.PORT || 5005;
app.listen(PORT, () => console.log(`KiddoCare Sync Server running on http://localhost:${PORT}`));