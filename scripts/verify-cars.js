const mongoose = require('mongoose');

(async() => {
  await mongoose.connect('mongodb://localhost:27017/Car_rental');
  const collection = mongoose.connection.db.collection('Cars');
  const docs = await collection.find({}).toArray();
  
  console.log(`Total cars in DB: ${docs.length}\n`);
  
  const duplicates = new Map();
  docs.forEach(doc => {
    const name = String(doc.car_name || '').trim();
    if (!duplicates.has(name)) {
      duplicates.set(name, []);
    }
    duplicates.get(name).push(doc._id);
  });
  
  console.log(`Unique car models: ${duplicates.size}\n`);
  
  let duplicateCount = 0;
  duplicates.forEach((ids, name) => {
    if (ids.length > 1) {
      console.log(`DUPLICATE: ${name} appears ${ids.length} times`);
      duplicateCount++;
    }
  });
  
  if (duplicateCount === 0) {
    console.log('No duplicates found.');
  }
  
  console.log('\nAll unique cars:');
  let i = 1;
  for (const [name, ids] of duplicates) {
    console.log(`  ${i}. ${name}`);
    i++;
  }
  
  await mongoose.disconnect();
})();
