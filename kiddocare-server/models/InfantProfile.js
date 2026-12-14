const mongoose = require('mongoose');

const ThermalReadingSchema = new mongoose.Schema({
  fahrenheit: { type: Number, required: true },
  alertLevel: { type: String, default: 'Normal' },
  loggedAt: { type: Date, default: Date.now }
});

const MedicineDoseSchema = new mongoose.Schema({
  drugName: { type: String, required: true },
  doseAmount: { type: String, required: true },
  scheduleTime: { type: String, required: true },
  completed: { type: Boolean, default: false }
});

const GrowthStageSchema = new mongoose.Schema({
  stageTitle: { type: String, required: true },
  targetMonth: { type: Number, required: true },
  reached: { type: Boolean, default: false },
  reachedOn: { type: Date }
});

const AudioNoteSchema = new mongoose.Schema({
  noteText: { type: String, required: true },
  tag: { type: String, default: 'Voice Entry' },
  recordedAt: { type: Date, default: Date.now }
});

const InfantProfileSchema = new mongoose.Schema({
  childName: { type: String, required: true, default: 'Aarav' },
  birthDate: { type: String, default: '2026-06-15' },
  weightKg: { type: Number, default: 7.4 },
  bloodType: { type: String, default: 'O+' },
  thermalReadings: [ThermalReadingSchema],
  medicineDoses: [MedicineDoseSchema],
  growthStages: [GrowthStageSchema],
  audioNotes: [AudioNoteSchema]
}, { timestamps: true });

module.exports = mongoose.model('InfantProfile', InfantProfileSchema);