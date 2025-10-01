require('dotenv').config();
const { connectToDatabase } = require('../config/db');
const Company = require('../models/Company');

async function run() {
  await connectToDatabase();
  const sample = [
    { name: 'TCS', industry: 'Manufacturing', location: 'Hyderabad, INDIA', size: 1500, foundedYear: 1995, isActive: true },
    { name: 'Relaince', industry: 'Technology', location: 'Bangolre, INDIA', size: 350, foundedYear: 2010, isActive: true },
    { name: 'Balaji', industry: 'Food & Beverage', location: 'Rajkot, INDIA', size: 80, foundedYear: 2016, isActive: true },
    { name: 'Accenture', industry: 'Software', location: 'Pune, INDIA', size: 520, foundedYear: 2005, isActive: false },
    { name: 'Cipla', industry: 'Pharmaceuticals', location: 'Delhi, INDIA', size: 4200, foundedYear: 1987, isActive: true }
  ];
  await Company.deleteMany({});
  await Company.insertMany(sample);
  // eslint-disable-next-line no-console
  console.log('Seeded companies:', sample.length);
  process.exit(0);
}

run().catch((e) => {
  // eslint-disable-next-line no-console
  console.error(e);
  process.exit(1);
});



