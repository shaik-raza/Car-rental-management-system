const mongoose = require('mongoose');
const mongoURI = 'mongodb://localhost:27017/Car_rental';
async function inspect() {
    await mongoose.connect(mongoURI);
    const collections = await mongoose.connection.db.listCollections().toArray();
    console.log('Collections:', collections.map(c => c.name));
    for (const col of collections) {
        const count = await mongoose.connection.db.collection(col.name).countDocuments();
        console.log(`Collection ${col.name} has ${count} docs`);
    }
    process.exit(0);
}
inspect();
