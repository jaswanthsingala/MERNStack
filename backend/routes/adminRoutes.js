const express = require('express');
const Event = require('../models/Event');
const Registration = require('../models/Registration');

const router = express.Router();

// hardcoded admin credentials for simplicity
const ADMIN_USER = 'admin';
const ADMIN_PASS = 'admin123';

/**
 * @route   POST /api/admin/login
 * @desc    Validate admin credentials
 * @access  Public (but uses hardcoded checks)
 */
router.post('/login', (req, res) => {
  const { username, password } = req.body;
  if (username === ADMIN_USER && password === ADMIN_PASS) {
    return res.json({ message: 'Login successful' });
  }
  return res.status(401).json({ message: 'Invalid admin credentials' });
});

/**
 * @route   POST /api/admin/events
 * @desc    Add a new event (admin only)
 * @access  Public in this simple app
 */
router.post('/events', async (req, res) => {
  try {
    const { name, date, time, location } = req.body;
    if (!name || !date || !time || !location) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const event = new Event({ name, date, time, location });
    await event.save();

    res.status(201).json({ message: 'Event added successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

/**
 * @route   GET /api/admin/registrations
 * @desc    Return all registrations with event populated
 * @access  Public (typically would be protected)
 */
router.get('/registrations', async (req, res) => {
  try {
    const regs = await Registration.find().populate('event');
    res.json(regs);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
