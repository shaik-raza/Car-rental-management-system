const mongoose = require('mongoose');
const mongoURI = 'mongodb://localhost:27017/Car_rental';
async function inspect() {
    await mongoose.connect(mongoURI);
    const cars = await mongoose.connection.db.collection('Cars').find({}).toArray();
    console.log(`Checking ${cars.length} cars...`);
    cars.forEach(c => {
        if (!c.image_url && !c.imageUrl) {
            console.log(`Car ${c.name || c._id} has NO image field`);
        }
    });
    process.exit(0);
}
inspect();
