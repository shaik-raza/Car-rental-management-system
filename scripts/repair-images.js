const mongoose = require("mongoose");
const fs = require("fs");
const path = require("path");

const normalizeName = (name) => {
    if (!name) return "";
    return name.toLowerCase().replace(/[^a-z0-9]/g, "");
};

const FILE_NAME_ALIASES = {
    marutisuzukidzire: "maruti suzuki desire.jpeg",
    marutibrezza: "suzuki brezza.jpeg",
    hyundaitucson: "hyundai creta.jpeg",
    datsunredigo: "datson Redi-Go.jpeg",
    hundaielevate: "hyundai elevate.jpeg",
    volkswagentaigun: "volkswagen tiguan.jpeg",
};

const run = async () => {
    try {
        await mongoose.connect("mongodb://localhost:27017/Car_rental");
        const collection = mongoose.connection.db.collection("Cars");
        const carDocs = await collection.find({}).toArray();
        
        const imageDir = path.join(__dirname, "..", "public", "images", "cars");
        if (!fs.existsSync(imageDir)) {
            throw new Error(`Image folder not found: ${imageDir}`);
        }
        const files = fs.readdirSync(imageDir);
        const normalizedFiles = files.map(f => ({
            original: f,
            normalized: normalizeName(path.parse(f).name)
        }));
        
        let updatedCount = 0;
        let unmatchedCount = 0;
        const unmatchedNames = [];
        
        for (const doc of carDocs) {
            const normCarName = normalizeName(doc.car_name);
            const aliasFile = FILE_NAME_ALIASES[normCarName];
            let match = normalizedFiles.find(f => f.normalized === normCarName);

            if (!match && aliasFile) {
                match = normalizedFiles.find(f => f.original.toLowerCase() === aliasFile.toLowerCase());
            }
            
            if (!match) {
                // Try fuzzy match: car name contains file name or file name contains car name
                match = normalizedFiles.find(f => 
                    normCarName.includes(f.normalized) || f.normalized.includes(normCarName)
                );
            }
            
            if (match) {
                const newImageUrl = "/images/cars/" + encodeURIComponent(match.original);
                if (doc.image_url !== newImageUrl) {
                    console.log(`Updating ${doc.car_name}: ${doc.image_url} -> ${newImageUrl}`);
                    await collection.updateOne(
                        { _id: doc._id },
                        { $set: { image_url: newImageUrl, img: newImageUrl } }
                    );
                    updatedCount++;
                }
            } else {
                unmatchedCount++;
                if (unmatchedNames.length < 20) {
                    unmatchedNames.push(doc.car_name);
                }
            }
        }
        
        console.log("Updated: " + updatedCount);
        console.log("Still unmatched: " + unmatchedCount);
        console.log("First 20 unmatched car names:");
        unmatchedNames.forEach(n => console.log(" - " + n));
        
        await mongoose.disconnect();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

run();
