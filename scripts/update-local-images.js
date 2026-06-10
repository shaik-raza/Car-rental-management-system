const mongoose = require("mongoose");
const fs = require("fs");
const path = require("path");

const IMAGES_DIR = path.join(__dirname, "../public/images/cars");

// Create mapping of car names to image filenames
// Update this object with your actual image filenames
const CAR_IMAGE_MAPPING = {
  "Audi A4": "audi-a4.jpg",
  "BMW 3 Series": "bmw-3-series.jpg",
  "BMW X1": "bmw-x1.jpg",
  "Chevrolet Beat": "chevrolet-beat.jpg",
  "Datsun Redi-GO": "datsun-redi-go.jpg",
  "Ford EcoSport": "ford-ecosport.jpg",
  "Honda Amaze": "honda-amaze.jpg",
  "Honda City": "honda-city.jpg",
  "Honda Elevate": "honda-elevate.jpg",
  "Hyundai Creta": "hyundai-creta.jpg",
  "Hyundai Santro": "hyundai-santro.jpg",
  "Hyundai Tucson": "hyundai-tucson.jpg",
  "Hyundai Venue": "hyundai-venue.jpg",
  "Hyundai Verna": "hyundai-verna.jpg",
  "Hyundai i10": "hyundai-i10.jpg",
  "Hyundai i20": "hyundai-i20.jpg",
  "Jeep Compass": "jeep-compass.jpg",
  "Kia Carnival": "kia-carnival.jpg",
  "Kia Seltos": "kia-seltos.jpg",
  "Kia Sonet": "kia-sonet.jpg",
  "MG Astor": "mg-astor.jpg",
  "MG Gloster": "mg-gloster.jpg",
  "MG Hector": "mg-hector.jpg",
  "Mahindra Scorpio": "mahindra-scorpio.jpg",
  "Mahindra Scorpio N": "mahindra-scorpio-n.jpg",
  "Mahindra XUV300": "mahindra-xuv300.jpg",
  "Mahindra XUV700": "mahindra-xuv700.jpg",
  "Maruti Alto 800": "maruti-alto-800.jpg",
  "Maruti Brezza": "maruti-brezza.jpg",
  "Maruti Celerio": "maruti-celerio.jpg",
  "Maruti Grand Vitara": "maruti-grand-vitara.jpg",
  "Maruti S-Presso": "maruti-s-presso.jpg",
  "Maruti Suzuki Baleno": "maruti-suzuki-baleno.jpg",
  "Maruti Suzuki Dzire": "maruti-suzuki-dzire.jpg",
  "Maruti Suzuki Swift": "maruti-suzuki-swift.jpg",
  "Maruti WagonR": "maruti-wagonr.jpg",
  "Mercedes-Benz C-Class": "mercedes-benz-c-class.jpg",
  "Nissan Magnite": "nissan-magnite.jpg",
  "Renault Triber": "renault-triber.jpg",
  "Skoda Kushaq": "skoda-kushaq.jpg",
  "Skoda Rapid": "skoda-rapid.jpg",
  "Skoda Superb": "skoda-superb.jpg",
  "Tata Harrier": "tata-harrier.jpg",
  "Tata Nano": "tata-nano.jpg",
  "Tata Nexon": "tata-nexon.jpg",
  "Tata Punch": "tata-punch.jpg",
  "Tata Tiago": "tata-tiago.jpg",
  "Tesla Model 3": "tesla-model-3.jpg",
  "Toyota Fortuner": "toyota-fortuner.jpg",
  "Toyota Glanza": "toyota-glanza.jpg",
  "Toyota Innova Crysta": "toyota-innova-crysta.jpg",
  "Toyota Urban Cruiser Hyryder": "toyota-urban-cruiser-hyryder.jpg",
  "Volkswagen Polo": "volkswagen-polo.jpg",
  "Volkswagen Taigun": "volkswagen-taigun.jpg",
  "Volkswagen Tiguan": "volkswagen-tiguan.jpg",
  "Volkswagen Virtus": "volkswagen-virtus.jpg",
};

async function run() {
  console.log("=== Local Image Update Script ===\n");

  // Check what images exist
  console.log(`Checking for images in: ${IMAGES_DIR}\n`);
  
  if (!fs.existsSync(IMAGES_DIR)) {
    console.log("❌ Images directory does not exist!");
    console.log(`Create the folder: ${IMAGES_DIR}`);
    process.exitCode = 1;
    return;
  }

  const imageFiles = fs.readdirSync(IMAGES_DIR);
  console.log(`Found ${imageFiles.length} images:\n`);
  imageFiles.forEach((f) => console.log(`  - ${f}`));

  if (imageFiles.length === 0) {
    console.log("\n⚠️  No images found. Add images to the folder and try again.\n");
    console.log("Image naming guide:");
    console.log("  - Save images as: car-model.jpg");
    console.log("  - File paths should match the CAR_IMAGE_MAPPING in this script");
    console.log("  - Supported formats: .jpg, .jpeg, .png, .webp\n");
    
    console.log("Example: If you have 'Honda City', name the file 'honda-city.jpg'\n");
    process.exitCode = 0;
    return;
  }

  // Connect to database
  const dbUri = process.env.MONGODB_URI || "mongodb://localhost:27017/Car_rental";
  await mongoose.connect(dbUri);
  const collection = mongoose.connection.db.collection("Cars");

  const docs = await collection.find({}).toArray();
  console.log(`\nFound ${docs.length} cars in database\n`);

  // Update cars with local image URLs
  let updated = 0;
  let notFound = 0;

  for (const doc of docs) {
    const carName = String(doc.car_name || "").trim();
    const imageFilename = CAR_IMAGE_MAPPING[carName];

    if (imageFilename && imageFiles.includes(imageFilename)) {
      const imageUrl = `/images/cars/${imageFilename}`;
      await collection.updateOne({ _id: doc._id }, { $set: { image_url: imageUrl } });
      console.log(`✓ ${carName} → ${imageFilename}`);
      updated++;
    } else {
      console.log(`⚠ ${carName} - image not found (expected: ${imageFilename})`);
      notFound++;
    }
  }

  console.log(`\n=== Results ===`);
  console.log(`✓ Updated: ${updated} cars`);
  console.log(`⚠ Not found: ${notFound} cars`);

  if (notFound > 0) {
    console.log("\nNext steps:");
    console.log("1. Add the missing image files to: backend/public/images/cars/");
    console.log("2. Run this script again\n");
  }

  await mongoose.disconnect();
}

run()
  .catch((error) => {
    console.error("Error:", error.message);
    process.exitCode = 1;
  });
