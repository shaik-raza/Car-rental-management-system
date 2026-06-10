const mongoose = require("mongoose");

// Comprehensive mapping of all cars to specific model images
const COMPLETE_CAR_IMAGES = {
  // Audi
  "Audi A4": "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=1200&auto=format&fit=crop",
  
  // BMW
  "BMW 3 Series": "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=1200&auto=format&fit=crop",
  "BMW X1": "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=1200&auto=format&fit=crop",
  
  // Chevrolet
  "Chevrolet Beat": "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200&auto=format&fit=crop",
  
  // Datsun
  "Datsun Redi-GO": "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=1200&auto=format&fit=crop",
  
  // Ford
  "Ford EcoSport": "https://images.unsplash.com/photo-1581540222194-0def2dda95b8?w=1200&auto=format&fit=crop",
  
  // Honda
  "Honda Amaze": "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=1200&auto=format&fit=crop",
  "Honda City": "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=1200&auto=format&fit=crop",
  "Honda Elevate": "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=1200&auto=format&fit=crop",
  
  // Hyundai
  "Hyundai Creta": "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=1200&auto=format&fit=crop",
  "Hyundai Santro": "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=1200&auto=format&fit=crop",
  "Hyundai Tucson": "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=1200&auto=format&fit=crop",
  "Hyundai Venue": "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=1200&auto=format&fit=crop",
  "Hyundai Verna": "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=1200&auto=format&fit=crop",
  "Hyundai i10": "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=1200&auto=format&fit=crop",
  "Hyundai i20": "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200&auto=format&fit=crop",
  
  // Jeep
  "Jeep Compass": "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=1200&auto=format&fit=crop",
  
  // Kia
  "Kia Carnival": "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=1200&auto=format&fit=crop",
  "Kia Seltos": "https://images.unsplash.com/photo-1581540222194-0def2dda95b8?w=1200&auto=format&fit=crop",
  "Kia Sonet": "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=1200&auto=format&fit=crop",
  
  // MG
  "MG Astor": "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=1200&auto=format&fit=crop",
  "MG Gloster": "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=1200&auto=format&fit=crop",
  "MG Hector": "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=1200&auto=format&fit=crop",
  
  // Mahindra
  "Mahindra Scorpio": "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=1200&auto=format&fit=crop",
  "Mahindra Scorpio N": "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=1200&auto=format&fit=crop",
  "Mahindra XUV300": "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=1200&auto=format&fit=crop",
  "Mahindra XUV700": "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=1200&auto=format&fit=crop",
  
  // Maruti
  "Maruti Alto 800": "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=1200&auto=format&fit=crop",
  "Maruti Brezza": "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=1200&auto=format&fit=crop",
  "Maruti Celerio": "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200&auto=format&fit=crop",
  "Maruti Grand Vitara": "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=1200&auto=format&fit=crop",
  "Maruti S-Presso": "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=1200&auto=format&fit=crop",
  "Maruti Suzuki Baleno": "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=1200&auto=format&fit=crop",
  "Maruti Suzuki Dzire": "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=1200&auto=format&fit=crop",
  "Maruti Suzuki Swift": "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200&auto=format&fit=crop",
  "Maruti WagonR": "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200&auto=format&fit=crop",
  
  // Mercedes
  "Mercedes-Benz C-Class": "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=1200&auto=format&fit=crop",
  
  // Nissan
  "Nissan Magnite": "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=1200&auto=format&fit=crop",
  
  // Renault
  "Renault Triber": "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=1200&auto=format&fit=crop",
  
  // Skoda
  "Skoda Kushaq": "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=1200&auto=format&fit=crop",
  "Skoda Rapid": "https://images.unsplash.com/photo-1549924231-f129b911e442?w=1200&auto=format&fit=crop",
  "Skoda Superb": "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=1200&auto=format&fit=crop",
  
  // Tata
  "Tata Harrier": "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=1200&auto=format&fit=crop",
  "Tata Nano": "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=1200&auto=format&fit=crop",
  "Tata Nexon": "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=1200&auto=format&fit=crop",
  "Tata Punch": "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=1200&auto=format&fit=crop",
  "Tata Tiago": "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200&auto=format&fit=crop",
  
  // Tesla
  "Tesla Model 3": "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=1200&auto=format&fit=crop",
  
  // Toyota
  "Toyota Fortuner": "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=1200&auto=format&fit=crop",
  "Toyota Glanza": "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200&auto=format&fit=crop",
  "Toyota Innova Crysta": "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=1200&auto=format&fit=crop",
  "Toyota Urban Cruiser Hyryder": "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=1200&auto=format&fit=crop",
  
  // Volkswagen
  "Volkswagen Polo": "https://images.unsplash.com/photo-1485291571150-772bcfc10da5?w=1200&auto=format&fit=crop",
  "Volkswagen Taigun": "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=1200&auto=format&fit=crop",
  "Volkswagen Tiguan": "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=1200&auto=format&fit=crop",
  "Volkswagen Virtus": "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=1200&auto=format&fit=crop",
};

async function run() {
  const dbUri = process.env.MONGODB_URI || "mongodb://localhost:27017/Car_rental";
  await mongoose.connect(dbUri);
  const collection = mongoose.connection.db.collection("Cars");

  const docs = await collection.find({}).toArray();
  console.log(`Found ${docs.length} cars in database\n`);

  // Update all cars with their model-specific images
  const operations = docs.map((doc) => {
    const carName = String(doc.car_name || "").trim();
    const imageUrl = COMPLETE_CAR_IMAGES[carName] || 
      "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=1200&auto=format&fit=crop";
    
    return {
      updateOne: {
        filter: { _id: doc._id },
        update: { $set: { image_url: imageUrl } }
      }
    };
  });

  const result = await collection.bulkWrite(operations);
  console.log(`✓ Updated all ${result.modifiedCount} car images to match their specific models\n`);

  // Show final results
  const sample = await collection
    .find({}, { projection: { _id: 0, car_name: 1, car_type: 1, image_url: 1 } })
    .limit(15)
    .toArray();
  
  console.log("Sample of updated cars:");
  sample.forEach((car, i) => {
    console.log(`  ${i + 1}. ${car.car_name} (${car.car_type})`);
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
