const mongoose = require("mongoose");

async function inspectDatabase(dbName) {
  try {
    await mongoose.connect(`mongodb://localhost:27017/${dbName}`);
    const collection = mongoose.connection.db.collection("Cars");
    const total = await collection.countDocuments();
    const placeholders = await collection.countDocuments({
      image_url: { $regex: /^https?:\/\/example\.com\//i }
    });

    console.log(`${dbName}: total=${total}, placeholders=${placeholders}`);
  } catch (error) {
    console.log(`${dbName}: error=${error.message}`);
  } finally {
    await mongoose.disconnect();
  }
}

async function main() {
  await inspectDatabase("Car_rentals");
  await inspectDatabase("Car_rental");
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
