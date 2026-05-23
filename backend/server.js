const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/mern-calculator')
  .then(() => console.log('MongoDB connected!'))
  .catch(err => console.log('MongoDB error:', err));

// Schema — defines what gets saved in database
const calculationSchema = new mongoose.Schema({
  expression: String,
  result: Number,
  createdAt: { type: Date, default: Date.now }
});

const Calculation = mongoose.model('Calculation', calculationSchema);

// POST /api/calculate — runs when user presses =
app.post('/api/calculate', async (req, res) => {
  const { expression } = req.body;
  try {
    const result = Function('"use strict"; return (' + expression + ')')();
    const record = await Calculation.create({ expression, result });
    res.json(record);
  } catch (e) {
    res.status(400).json({ error: 'Invalid expression' });
  }
});

// GET /api/history — fetches all saved calculations
app.get('/api/history', async (req, res) => {
  const records = await Calculation.find().sort({ createdAt: -1 }).limit(20);
  res.json(records);
});

// DELETE /api/history — clears all history
app.delete('/api/history', async (req, res) => {
  await Calculation.deleteMany({});
  res.json({ message: 'History cleared' });
});

app.listen(5000, () => console.log('Server running on http://localhost:5000'));