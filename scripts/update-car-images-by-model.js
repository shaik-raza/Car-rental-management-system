const mongoose = require("mongoose");

// Exact car model to image URL mapping
const CAR_MODEL_IMAGES = {
  "Hyundai Creta": "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=1200&auto=format&fit=crop",
  "Toyota Innova Crysta": "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=1200&auto=format&fit=crop",
  "Honda City": "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=1200&auto=format&fit=crop",
  "Tata Nexon": "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=1200&auto=format&fit=crop",
  "Maruti Suzuki Swift": "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200&auto=format&fit=crop",
  "Mahindra Scorpio": "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=1200&auto=format&fit=crop",
  "Kia Seltos": "https://images.unsplash.com/photo-1581540222194-0def2dda95b8?w=1200&auto=format&fit=crop",
  "Volkswagen Polo": "https://images.unsplash.com/photo-1485291571150-772bcfc10da5?w=1200&auto=format&fit=crop",
  "Skoda Rapid": "https://images.unsplash.com/photo-1549924231-f129b911e442?w=1200&auto=format&fit=crop",
  "Toyota Fortuner": "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=1200&auto=format&fit=crop",
  "Maruti Suzuki Baleno": "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=1200&auto=format&fit=crop",
  "Hyundai Venue": "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=1200&auto=format&fit=crop",
  "Maruti Suzuki Ertiga": "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=1200&auto=format&fit=crop",
  "Renault Duster": "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=1200&auto=format&fit=crop",
  "Ford EcoSport": "https://images.unsplash.com/photo-1581540222194-0def2dda95b8?w=1200&auto=format&fit=crop",
  "Kia Sonet": "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=1200&auto=format&fit=crop",
  "MG Hector": "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=1200&auto=format&fit=crop",
  "Hyundai Tucson": "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=1200&auto=format&fit=crop",
  "Honda BR-V": "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=1200&auto=format&fit=crop",
  "Nissan Magnite": "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=1200&auto=format&fit=crop",
  "Mahindra XUV500": "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=1200&auto=format&fit=crop",
};

const TYPE_IMAGE_MAP = {
  suv: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=1200&auto=format&fit=crop",
  sedan: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=1200&auto=format&fit=crop",
  hatchback: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200&auto=format&fit=crop",
  van: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=1200&auto=format&fit=crop",
};

function pickImageUrl(doc) {
  const carName = String(doc.car_name || "").trim();
  
  // First try exact match
  if (CAR_MODEL_IMAGES[carName]) {
    return CAR_MODEL_IMAGES[carName];
  }

  // Fallback to type-based
  const type = String(doc.car_type || "").toLowerCase();
  if (type.includes("suv")) return TYPE_IMAGE_MAP.suv;
  if (type.includes("sedan")) return TYPE_IMAGE_MAP.sedan;
  if (type.includes("hatchback")) return TYPE_IMAGE_MAP.hatchback;
  if (type.includes("van")) return TYPE_IMAGE_MAP.van;
  
  return TYPE_IMAGE_MAP.sedan;
}

async function run() {
  const dbUri = process.env.MONGODB_URI || "mongodb://localhost:27017/Car_rental";
  await mongoose.connect(dbUri);
  const collection = mongoose.connection.db.collection("Cars");

  // Get all cars
  const docs = await collection.find({}).toArray();
  
  if (docs.length === 0) {
    console.log("No cars found in database");
    return;
  }

  console.log(`Found ${docs.length} cars. Updating images to match car models...`);

  // Update each car with correct image
  const operations = docs.map((doc) => ({
    updateOne: {
      filter: { _id: doc._id },
      update: { $set: { image_url: pickImageUrl(doc) } }
    }
  }));

  const result = await collection.bulkWrite(operations);
  console.log(`\n✓ Updated ${result.modifiedCount} car images`);

  // Show results
  const sample = await collection
    .find({}, { projection: { _id: 0, car_name: 1, car_type: 1, image_url: 1 } })
    .limit(10)
    .toArray();
  
  console.log("\nSample results:");
  sample.forEach((car) => {
    console.log(`  ${car.car_name} (${car.car_type})`);
  });
}

run()
  .catch((error) => {
    console.error("Error:", error.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    await mongoose.disconnect();
  });
