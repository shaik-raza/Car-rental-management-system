const mongoose = require("mongoose");

async function checkDb(dbName) {
  try {
    await mongoose.connect(`mongodb://localhost:27017/${dbName}`);
    const coll = mongoose.connection.db.collection("Cars");
    const count = await coll.countDocuments();
    const sample = await coll
      .find({}, { projection: { _id: 0, car_name: 1, car_type: 1, image_url: 1 } })
      .limit(10)
      .toArray();
    
    console.log(`\n=== ${dbName} ===`);
    console.log(`Total cars: ${count}`);
    console.log(JSON.stringify(sample, null, 2));
  } catch (e) {
    console.log(`${dbName}: error - ${e.message}`);
  } finally {
    await mongoose.disconnect();
  }
}

(async () => {
  await checkDb("Car_rentals");
  await checkDb("Car_rental");
})().catch(console.error);
