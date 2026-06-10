const mongoose = require("mongoose");

// MongoDB connection
const MONGODB_URI = "mongodb://localhost:27017/Car_rental";

const LOCAL_IMAGE_BASE = "/images/cars";

// Map each DB car name to the local image file copied from D:\Car-rental-images
const CAR_IMAGE_FILE_MAP = {
  "Audi A4": "audi a4.jpeg",
  "BMW 3 Series": "BMW 3 series.jpeg",
  "BMW X1": "BMW X1.jpeg",
  "Chevrolet Beat": "chevrolet beat.jpeg",
  "Datsun Redi-GO": "datson Redi-Go.jpeg",
  "Ford EcoSport": "ford ecosport.jpeg",
  "Honda Amaze": "honda amaze.jpeg",
  "Honda City": "honda city.jpeg",
  "Honda Elevate": "hyundai elevate.jpeg",
  "Hyundai Creta": "hyundai creta.jpeg",
  "Hyundai i10": "hyundai i10.jpeg",
  "Hyundai i20": "hyundai i20.jpeg",
  "Hyundai Santro": "hyundai santro.jpeg",
  "Hyundai Tucson": "hyundai creta.jpeg",
  "Hyundai Venue": "hyundai venue.jpeg",
  "Hyundai Verna": "hyundai verna.jpeg",
  "Jeep Compass": "jeep compass.jpeg",
  "Kia Carnival": "kia carnival.jpeg",
  "Kia Seltos": "kia seltos.jpeg",
  "Kia Sonet": "kia sonet.jpeg",
  "Mahindra Scorpio": "mahindra scorpio.jpeg",
  "Mahindra Scorpio N": "mahindra scorpio.jpeg",
  "Mahindra XUV300": "mahindra xuv300.jpeg",
  "Mahindra XUV700": "mahindra xuv700.jpeg",
  "Maruti Alto 800": "maruti alto 800.jpeg",
  "Maruti Brezza": "suzuki brezza.jpeg",
  "Maruti Celerio": "maruti celerio.jpeg",
  "Maruti Grand Vitara": "maruti grand vitara.jpeg",
  "Maruti S-Presso": "maruti s-presso.jpeg",
  "Maruti Suzuki Baleno": "suzuki baleno.jpeg",
  "Maruti Suzuki Dzire": "maruti suzuki desire.jpeg",
  "Maruti Suzuki Swift": "maruti suzuki swift.jpeg",
  "Maruti WagonR": "maruti wagonR.jpeg",
  "Mercedes-Benz C-Class": "mercedes benz c class.jpeg",
  "MG Astor": "MG astor.jpeg",
  "MG Gloster": "MG gloster.jpeg",
  "MG Hector": "MG hector.jpeg",
  "Nissan Magnite": "nissan magnite.jpeg",
  "Renault Triber": "renault triber.jpeg",
  "Skoda Kushaq": "skoda kushaq.jpeg",
  "Skoda Rapid": "skoda rapid.jpeg",
  "Skoda Superb": "skoda superb.jpeg",
  "Tata Harrier": "tata harrier.jpeg",
  "Tata Nano": "tata nano.jpeg",
  "Tata Nexon": "nexon.jfif",
  "Tata Punch": "tata punch.jpeg",
  "Tata Tiago": "tata tiago.jpeg",
  "Tesla Model 3": "tesla model 3.jpeg",
  "Toyota Fortuner": "toyota fortuner.jpeg",
  "Toyota Glanza": "toyota glanza.jpeg",
  "Toyota Innova Crysta": "toyota innova crysta.jpeg",
  "Toyota Urban Cruiser Hyryder": "toyota urban cruiser .jpeg",
  "Volkswagen Polo": "volkswagen polo.jpeg",
  "Volkswagen Taigun": "volkswagen tiguan.jpeg",
  "Volkswagen Tiguan": "volkswagen tiguan.jpeg",
  "Volkswagen Virtus": "volkswagen virtus.jpeg",
};

async function generateCarImages() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log("✅ Connected to MongoDB");

    const db = mongoose.connection.db;
    const carsCollection = db.collection("Cars");

    // Get all cars
    const cars = await carsCollection.find({}).toArray();
    console.log(`📊 Found ${cars.length} cars in database\n`);

    if (cars.length === 0) {
      console.log("❌ No cars found in database!");
      process.exit(1);
    }

    let updatedCount = 0;
    const results = [];

    for (const car of cars) {
      const carName = car.car_name || car.name || "Unknown";
      
      // Build local static path to file in backend/public/images/cars
      const imageFile = CAR_IMAGE_FILE_MAP[carName];
      let imageUrl = imageFile ? `${LOCAL_IMAGE_BASE}/${encodeURIComponent(imageFile)}` : null;
      
      // If car not found in mapping, log it and use a safe local fallback
      if (!imageUrl) {
        console.log(`⚠️  Warning: No specific local image found for "${carName}", using fallback`);
        imageUrl = `${LOCAL_IMAGE_BASE}/hyundai%20creta.jpeg`;
      }

      // Update car with new image URL
      const result = await carsCollection.updateOne(
        { _id: car._id },
        { 
          $set: { 
            img: imageUrl,
            image_url: imageUrl,
            updated_at: new Date()
          } 
        }
      );

      if (result.modifiedCount > 0) {
        updatedCount++;
        results.push({
          carName,
          imageUrl: imageUrl.substring(0, 50) + "...",
          status: "✅ Updated"
        });
      }
    }

    console.log("\n🖼️  IMAGE MAPPING COMPLETE");
    console.log("═".repeat(90));
    console.log(`Car Name${" ".repeat(35)}Image URL (Preview)`);
    console.log("═".repeat(90));
    results.forEach((r) => {
      console.log(`${r.carName.padEnd(40)}${r.imageUrl}`);
    });
    console.log("═".repeat(90));
    console.log(`\n✨ Successfully updated ${updatedCount}/${cars.length} cars with LOCAL car-name images!`);
    console.log("✅ Cars now use images from backend/public/images/cars on the frontend.\n");

    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error("❌ Error:", error.message);
    process.exit(1);
  }
}

generateCarImages();
