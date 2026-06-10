const fs = require("fs");
const path = require("path");

const IMAGES_DIR = path.join(__dirname, "../public/images/cars");

console.log("=== Required Image Files ===\n");
console.log(`Image Location: ${IMAGES_DIR}\n`);

const requiredImages = [
  "audi-a4.jpg",
  "bmw-3-series.jpg",
  "bmw-x1.jpg",
  "chevrolet-beat.jpg",
  "datsun-redi-go.jpg",
  "ford-ecosport.jpg",
  "honda-amaze.jpg",
  "honda-city.jpg",
  "honda-elevate.jpg",
  "hyundai-creta.jpg",
  "hyundai-santro.jpg",
  "hyundai-tucson.jpg",
  "hyundai-venue.jpg",
  "hyundai-verna.jpg",
  "hyundai-i10.jpg",
  "hyundai-i20.jpg",
  "jeep-compass.jpg",
  "kia-carnival.jpg",
  "kia-seltos.jpg",
  "kia-sonet.jpg",
  "mg-astor.jpg",
  "mg-gloster.jpg",
  "mg-hector.jpg",
  "mahindra-scorpio.jpg",
  "mahindra-scorpio-n.jpg",
  "mahindra-xuv300.jpg",
  "mahindra-xuv700.jpg",
  "maruti-alto-800.jpg",
  "maruti-brezza.jpg",
  "maruti-celerio.jpg",
  "maruti-grand-vitara.jpg",
  "maruti-s-presso.jpg",
  "maruti-suzuki-baleno.jpg",
  "maruti-suzuki-dzire.jpg",
  "maruti-suzuki-swift.jpg",
  "maruti-wagonr.jpg",
  "mercedes-benz-c-class.jpg",
  "nissan-magnite.jpg",
  "renault-triber.jpg",
  "skoda-kushaq.jpg",
  "skoda-rapid.jpg",
  "skoda-superb.jpg",
  "tata-harrier.jpg",
  "tata-nano.jpg",
  "tata-nexon.jpg",
  "tata-punch.jpg",
  "tata-tiago.jpg",
  "tesla-model-3.jpg",
  "toyota-fortuner.jpg",
  "toyota-glanza.jpg",
  "toyota-innova-crysta.jpg",
  "toyota-urban-cruiser-hyryder.jpg",
  "volkswagen-polo.jpg",
  "volkswagen-taigun.jpg",
  "volkswagen-tiguan.jpg",
  "volkswagen-virtus.jpg",
];

// Check which files exist
let existing = [];
let missing = [];

requiredImages.forEach((file) => {
  const filePath = path.join(IMAGES_DIR, file);
  if (fs.existsSync(filePath)) {
    existing.push(file);
  } else {
    missing.push(file);
  }
});

console.log(`✓ Found: ${existing.length}/${requiredImages.length}\n`);

if (existing.length > 0) {
  console.log("Existing files:");
  existing.forEach((f) => console.log(`  ✓ ${f}`));
}

if (missing.length > 0) {
  console.log(`\nMissing files: ${missing.length}\n`);
  console.log("Add these files:");
  missing.forEach((f) => console.log(`  • ${f}`));
  console.log("\nPath: backend/public/images/cars/");
}

console.log("\n=== Steps ===");
console.log("1. Download or take photos of each car model");
console.log("2. Rename them using the format above (e.g., honda-city.jpg)");
console.log("3. Save them in: backend/public/images/cars/");
console.log("4. Run: node scripts/update-local-images.js");
