require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const InfantProfile = require('./models/InfantProfile');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/kiddocare_db';

mongoose.connect(MONGO_URI)
  .then(() => console.log('KiddoCare MongoDB Connected'))
  .catch((err) => console.error('MongoDB Connection Error:', err));

async function fetchOrInitProfile() {
  let profile = await InfantProfile.findOne();
  if (!profile) {
    profile = await InfantProfile.create({
      childName: 'Aarav',
      birthDate: '2026-06-15',
      weightKg: 7.4,
      bloodType: 'O+',
      thermalReadings: [{ fahrenheit: 98.4, alertLevel: 'Normal' }],
      medicineDoses: [
        { drugName: 'Vitamin D3 Drops', doseAmount: '0.5 ml', scheduleTime: '09:00 AM', completed: false }
      ],
      growthStages: [
        { stageTitle: 'First Social Smile', targetMonth: 2, reached: true, reachedOn: new Date() },
        { stageTitle: 'Holds Head Steady', targetMonth: 4, reached: true, reachedOn: new Date() },
        { stageTitle: 'Rolls Over Independently', targetMonth: 6, reached: false }
      ]
    });
  }
  return profile;
}

// GET full infant profile
app.get('/api/infant', async (req, res) => {
  try {
    const profile = await fetchOrInitProfile();
    res.json(profile);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// UPDATE infant details
app.put('/api/infant', async (req, res) => {
  try {
    const profile = await fetchOrInitProfile();
    const { childName, birthDate, weightKg, bloodType } = req.body;
    if (childName) profile.childName = childName;
    if (birthDate) profile.birthDate = birthDate;
    if (weightKg) profile.weightKg = weightKg;
    if (bloodType) profile.bloodType = bloodType;
    await profile.save();
    res.json(profile);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ADD thermal reading
app.post('/api/infant/thermal', async (req, res) => {
  try {
    const profile = await fetchOrInitProfile();
    const fahrenheit = parseFloat(req.body.fahrenheit);
    const alertLevel = fahrenheit >= 100.4 ? 'Fever Alert' : fahrenheit >= 99.5 ? 'Mildly Elevated' : 'Normal';
    profile.thermalReadings.unshift({ fahrenheit, alertLevel });
    await profile.save();
    res.json(profile);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ADD medicine dose
app.post('/api/infant/medicines', async (req, res) => {
  try {
    const profile = await fetchOrInitProfile();
    profile.medicineDoses.push(req.body);
    await profile.save();
    res.json(profile);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// TOGGLE medicine completed
app.patch('/api/infant/medicines/:id', async (req, res) => {
  try {
    const profile = await fetchOrInitProfile();
    const item = profile.medicineDoses.id(req.params.id);
    if (!item) return res.status(404).json({ error: 'Medicine not found' });
    item.completed = !item.completed;
    await profile.save();
    res.json(profile);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ADD growth stage
app.post('/api/infant/stages', async (req, res) => {
  try {
    const profile = await fetchOrInitProfile();
    profile.growthStages.push(req.body);
    await profile.save();
    res.json(profile);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// TOGGLE growth stage
app.patch('/api/infant/stages/:id', async (req, res) => {
  try {
    const profile = await fetchOrInitProfile();
    const stage = profile.growthStages.id(req.params.id);
    if (!stage) return res.status(404).json({ error: 'Stage not found' });
    stage.reached = !stage.reached;
    stage.reachedOn = stage.reached ? new Date() : null;
    await profile.save();
    res.json(profile);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ADD audio voice note
app.post('/api/infant/notes', async (req, res) => {
  try {
    const profile = await fetchOrInitProfile();
    profile.audioNotes.unshift(req.body);
    await profile.save();
    res.json(profile);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => console.log(`KiddoCare Server live on http://localhost:${PORT}`));