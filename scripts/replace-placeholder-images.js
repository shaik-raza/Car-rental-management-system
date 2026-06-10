const mongoose = require("mongoose");

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/Car_rentals";

const NAME_IMAGE_MAP = [
  { pattern: /creta/i, url: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=1200&auto=format&fit=crop" },
  { pattern: /innova/i, url: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=1200&auto=format&fit=crop" },
  { pattern: /city/i, url: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=1200&auto=format&fit=crop" },
  { pattern: /nexon/i, url: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=1200&auto=format&fit=crop" },
  { pattern: /swift/i, url: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200&auto=format&fit=crop" },
  { pattern: /scorpio/i, url: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=1200&auto=format&fit=crop" },
  { pattern: /seltos/i, url: "https://images.unsplash.com/photo-1581540222194-0def2dda95b8?w=1200&auto=format&fit=crop" },
  { pattern: /polo/i, url: "https://images.unsplash.com/photo-1485291571150-772bcfc10da5?w=1200&auto=format&fit=crop" },
  { pattern: /rapid/i, url: "https://images.unsplash.com/photo-1549924231-f129b911e442?w=1200&auto=format&fit=crop" },
  { pattern: /fortuner/i, url: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=1200&auto=format&fit=crop" },
  { pattern: /baleno/i, url: "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=1200&auto=format&fit=crop" },
  { pattern: /venue/i, url: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=1200&auto=format&fit=crop" }
];

const TYPE_IMAGE_MAP = {
  suv: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=1200&auto=format&fit=crop",
  sedan: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=1200&auto=format&fit=crop",
  hatchback: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200&auto=format&fit=crop",
  van: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=1200&auto=format&fit=crop",
  mpv: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=1200&auto=format&fit=crop"
};

function pickImageUrl(doc) {
  const name = String(doc.car_name || "");
  const type = String(doc.car_type || "").toLowerCase();

  const nameMatch = NAME_IMAGE_MAP.find((item) => item.pattern.test(name));
  if (nameMatch) return nameMatch.url;

  if (type.includes("suv")) return TYPE_IMAGE_MAP.suv;
  if (type.includes("sedan")) return TYPE_IMAGE_MAP.sedan;
  if (type.includes("hatch")) return TYPE_IMAGE_MAP.hatchback;
  if (type.includes("van")) return TYPE_IMAGE_MAP.van;
  if (type.includes("mpv")) return TYPE_IMAGE_MAP.mpv;

  return TYPE_IMAGE_MAP.sedan;
}

async function run() {
  await mongoose.connect(MONGODB_URI);
  const collection = mongoose.connection.db.collection("Cars");

  const docs = await collection
    .find({
      $or: [
        { image_url: { $regex: /^https?:\/\/example\.com\//i } },
        { image_url: { $exists: false } },
        { image_url: "" },
        { image_url: null }
      ]
    })
    .toArray();

  if (docs.length === 0) {
    console.log("No placeholder image URLs found. Nothing to update.");
    return;
  }

  const operations = docs.map((doc) => ({
    updateOne: {
      filter: { _id: doc._id },
      update: { $set: { image_url: pickImageUrl(doc) } }
    }
  }));

  const result = await collection.bulkWrite(operations);
  console.log(`Matched: ${result.matchedCount}, Modified: ${result.modifiedCount}`);

  const sample = await collection
    .find({}, { projection: { _id: 0, car_name: 1, car_type: 1, image_url: 1 } })
    .limit(10)
    .toArray();
  console.log(JSON.stringify(sample, null, 2));
}

run()
  .catch((error) => {
    console.error("Migration failed:", error.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    await mongoose.disconnect();
  });
