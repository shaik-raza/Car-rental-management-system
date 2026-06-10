const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');
const mongoURI = 'mongodb://localhost:27017/Car_rental';
async function run() {
    try {
        await mongoose.connect(mongoURI);
        const db = mongoose.connection.db;
        const cars = await db.collection('Cars').find({}).toArray();
        const localPath = path.join(__dirname, '..', 'public', 'images', 'cars');
        const files = fs.readdirSync(localPath);
        const lowerFiles = files.map(f => f.toLowerCase());
        let missingCaseSensitive = [];
        let missingCaseInsensitive = [];
        cars.forEach(car => {
            const val = car.image_url || car.imageUrl;
            if (!val) return;
            const filename = decodeURIComponent(val.split('/').pop());
            if (!files.includes(filename)) {
                missingCaseSensitive.push(filename);
            }
            if (!lowerFiles.includes(filename.toLowerCase())) {
                missingCaseInsensitive.push(filename);
            }
        });
        console.log('Total Cars:', cars.length);
        console.log('Missing (Case-Sensitive):', missingCaseSensitive.length);
        console.log('Missing (Case-Insensitive):', missingCaseInsensitive.length);
        console.log('Top 20 Missing Names (Case-Sensitive):');
        console.log(JSON.stringify([...new Set(missingCaseSensitive)].slice(0, 20), null, 2));
        process.exit(0);
    } catch (err) {
        process.exit(1);
    }
}
run();
