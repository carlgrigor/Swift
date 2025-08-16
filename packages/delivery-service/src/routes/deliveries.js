const express = require('express');
const Delivery = require('../models/Delivery');
const authMiddleware = require('../middleware/authMiddleware');
const { getIO } = require('../socketService');

const router = express.Router();

router.post('/', authMiddleware, async (req, res) => {
  try {
    const delivery = await Delivery.create({ ...req.body, userId: req.user.id });
    getIO().emit('new_delivery', delivery);
    res.status(201).json(delivery);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Add other routes as needed

module.exports = router;
