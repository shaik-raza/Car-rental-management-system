const mongoose = require('mongoose');

(async() => {
  await mongoose.connect('mongodb://localhost:27017/Car_rental');
  const collection = mongoose.connection.db.collection('Cars');
  const docs = await collection.find({}).limit(20).toArray();
  
  console.log('Sample of current car images in DB:\n');
  docs.forEach((doc, i) => {
    console.log(`${i + 1}. ${doc.car_name}`);
    console.log(`   Image URL: ${doc.image_url}`);
    console.log('');
  });
  
  await mongoose.disconnect();
})();
