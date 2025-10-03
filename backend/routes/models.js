const express = require('express');
const router = express.Router();
const Model = require('../models/Model');
const upload = require('../middleware/upload');
const csv = require('csv-parser');
const fs = require('fs');

router.get('/', async (req, res) => {
  const models = await Model.find({ army: req.query.armyId });
  res.json(models);
});

router.post('/', async (req, res) => {
  const model = await Model.create(req.body);
  res.status(201).json(model);
});

router.patch('/:id', async (req, res) => {
  const model = await Model.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(model);
});

router.post('/:id/upload', upload.array('files'), async (req, res) => {
  const model = await Model.findById(req.params.id);
  req.files.forEach(file => {
    const ext = file.originalname.split('.').pop().toLowerCase();
    if (ext === 'stl') model.stlUrl = `/uploads/${file.filename}`;
    else model.imageUrl = `/uploads/${file.filename}`;
  });
  await model.save();
  res.json(model);
});

router.post('/batch', async (req, res) => {
  const { army, models } = req.body;
  const created = await Model.insertMany(models.map(m => ({ ...m, army })));
  res.status(201).json(created);
});

router.post('/import-csv', upload.single('csv'), async (req, res) => {
  const results = [];
  const armyId = req.body.army;
  fs.createReadStream(req.file.path)
    .pipe(csv())
    .on('data', row => {
      results.push({
        name: row.name,
        printed: row.printed === 'true',
        painted: row.painted === 'true',
        based: row.based === 'true',
        gameReady: row.gameReady === 'true',
        imageUrl: row.imageUrl || '',
        stlUrl: row.stlUrl || '',
        army: armyId,
      });
    })
    .on('end', async () => {
      const created = await Model.insertMany(results);
      res.status(201).json(created);
    });
});

module.exports = router;