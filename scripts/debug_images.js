const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');
const mongoURI = 'mongodb://localhost:27017/Car_rental';
async function run() {
    await mongoose.connect(mongoURI);
    const db = mongoose.connection.db;
    const cars = await db.collection('Cars').find({}).toArray();
    const localPath = path.join(__dirname, '..', 'public', 'images', 'cars');
    const files = fs.readdirSync(localPath);
    const lowerFiles = files.map(f => f.toLowerCase());
    
    cars.forEach(car => {
        const val = car.image_url || car.imageUrl;
        const filename = decodeURIComponent(val.split('/').pop());
        const exists = files.includes(filename);
        const existsLower = lowerFiles.includes(filename.toLowerCase());
        console.log(`URL: ${val} | Decoded: ${filename} | Exists: ${exists} | ExistsLower: ${existsLower}`);
    });
    process.exit(0);
}
run();
