require('dotenv').config();
const mongoose = require('mongoose');
const Game = require('./models/Game');
const Army = require('./models/Army');
const Model = require('./models/Model');

mongoose.connect(process.env.MONGO_URI);

async function seed() {
  await Game.deleteMany();
  await Army.deleteMany();
  await Model.deleteMany();

  const game = await Game.create({ name: 'Marvel Crisis Protocol' });

  const avengers = await Army.create({ name: 'Avengers', game: game._id });
  const cabal = await Army.create({ name: 'Cabal', game: game._id });

  const models = [
    { name: 'Captain America', printed: true, painted: true, based: false, gameReady: true },
    { name: 'Iron Man', printed: true, painted: false, based: false, gameReady: false },
    { name: 'Black Widow', printed: false, painted: false, based: false, gameReady: false },
  ];

  await Model.insertMany(models.map(m => ({ ...m, army: avengers._id })));

  console.log('✅ Seed complete');
  mongoose.disconnect();
}

seed();