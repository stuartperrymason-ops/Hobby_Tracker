const express = require('express');
const router = express.Router();
const Army = require('../models/Army');

router.get('/', async (req, res) => {
  const armies = await Army.find({ game: req.query.gameId });
  res.json(armies);
});

module.exports = router;