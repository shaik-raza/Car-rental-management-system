const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

const app = express();

const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/Car_rental";
const FRONTEND_URL = process.env.FRONTEND_URL || "http://localhost:3000";
const OWNER_PASSWORD = process.env.OWNER_PASSWORD || "PASSWORD";

const memoryDb = {
  Cars: [],
  Bookings: [],
  Users: []
};

let databaseMode = "mongo";

function seedMemoryData() {
  if (memoryDb.Cars.length > 0) {
    return;
  }

  memoryDb.Cars = [
    {
      _id: createObjectId(),
      car_id: "demo-1",
      car_name: "Toyota Corolla",
      car_type: "Sedan",
      base_price: 2800,
      seats: 5,
      fuel_type: "Petrol",
      transmission: "Automatic",
      ac: true,
      km: 180,
      condition: "Good",
      status: "available",
      image_url: "/images/cars/nexon.jfif",
      badge: "sedan"
    },
    {
      _id: createObjectId(),
      car_id: "demo-2",
      car_name: "Hyundai Creta",
      car_type: "SUV",
      base_price: 4200,
      seats: 5,
      fuel_type: "Diesel",
      transmission: "Automatic",
      ac: true,
      km: 120,
      condition: "Good",
      status: "available",
      image_url: "/images/cars/nexon.jfif",
      badge: "suv"
    },
    {
      _id: createObjectId(),
      car_id: "demo-3",
      car_name: "Maruti Swift",
      car_type: "Hatchback",
      base_price: 1900,
      seats: 4,
      fuel_type: "Petrol",
      transmission: "Manual",
      ac: true,
      km: 95,
      condition: "Good",
      status: "available",
      image_url: "/images/cars/nexon.jfif",
      badge: "economy"
    }
  ];
}

function createObjectId() {
  return new mongoose.Types.ObjectId();
}

function isObjectIdValue(value) {
  return Boolean(value && typeof value === "object" && (value._bsontype === "ObjectId" || value.constructor?.name === "ObjectId"));
}

function cloneDocument(document) {
  return JSON.parse(JSON.stringify(document));
}

function getStore(name) {
  return memoryDb[name] || [];
}

function setStore(name, value) {
  memoryDb[name] = value;
}

async function getCollection(name) {
  if (databaseMode === "mongo" && mongoose.connection.readyState === 1 && mongoose.connection.db) {
    return mongoose.connection.db.collection(name);
  }

  return {
    find: (query = {}) => ({
      toArray: async () => {
        const docs = getStore(name);
        return docs.filter((document) => {
          return Object.entries(query).every(([key, expected]) => {
            const actual = document[key];

            if (expected && typeof expected === "object" && !Array.isArray(expected)) {
              if (Array.isArray(expected.$nin)) {
                return !expected.$nin.includes(actual);
              }
              if (isObjectIdValue(expected) || isObjectIdValue(actual)) {
                return String(actual) === String(expected);
              }
              return actual === expected;
            }

            return String(actual) === String(expected);
          });
        }).map(cloneDocument);
      }
    }),
    findOne: async (query = {}) => {
      const docs = await (await getCollection(name)).find(query).toArray();
      return docs[0] || null;
    },
    insertOne: async (document) => {
      const stored = { ...cloneDocument(document), _id: createObjectId() };
      const docs = getStore(name);
      docs.push(stored);
      setStore(name, docs);
      return { insertedId: stored._id };
    },
    updateOne: async (filter, update) => {
      const docs = getStore(name);
      const targetIndex = docs.findIndex((document) => String(document._id) === String(filter._id));
      if (targetIndex === -1) {
        return { matchedCount: 0, modifiedCount: 0 };
      }

      const current = docs[targetIndex];
      if (update?.$set) {
        docs[targetIndex] = { ...current, ...cloneDocument(update.$set) };
      }

      setStore(name, docs);
      return { matchedCount: 1, modifiedCount: 1 };
    },
    deleteOne: async (filter) => {
      const docs = getStore(name);
      const targetIndex = docs.findIndex((document) => String(document._id) === String(filter._id));
      if (targetIndex === -1) {
        return { deletedCount: 0 };
      }

      docs.splice(targetIndex, 1);
      setStore(name, docs);
      return { deletedCount: 1 };
    },
    countDocuments: async () => getStore(name).length
  };
}

// CORS configuration
app.use(cors({
  origin: [FRONTEND_URL, "http://localhost:3000", "http://localhost:3001", "http://localhost:5173"],
  methods: ["GET", "POST", "PATCH", "DELETE", "OPTIONS"],
  credentials: true,
  allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json());

// Serve static files from public folder (for local images)
app.use(express.static(path.join(__dirname, "public")));

function parseDateOnly(value) {
  if (!value || typeof value !== "string") return null;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const date = new Date(`${value}T00:00:00.000Z`);
  return Number.isNaN(date.getTime()) ? null : date;
}

function parseLegacyDate(value, fallbackYear) {
  if (!value || typeof value !== "string") return null;
  const parsed = new Date(`${value}, ${fallbackYear}`);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

function toIsoDate(date) {
  return date.toISOString().split("T")[0];
}

function getBookingRange(booking) {
  const fallbackYear = new Date(booking?.createdAt || Date.now()).getFullYear();
  const start = parseDateOnly(booking?.start_date) || parseLegacyDate(booking?.date, fallbackYear);
  const end = parseDateOnly(booking?.end_date) || parseLegacyDate(booking?.returnDate, fallbackYear);
  if (!start || !end) return null;
  return { start, end };
}

// ═══════════════════════════════════════════════════════════════
// HEALTH CHECK
// ═══════════════════════════════════════════════════════════════
app.get("/health", (req, res) => {
  const isMongoConnected = mongoose.connection.readyState === 1;
  res.json({
    server: "ok",
    mongo: isMongoConnected ? "connected" : "disconnected"
  });
});

// ═══════════════════════════════════════════════════════════════
// CARS ENDPOINTS
// ═══════════════════════════════════════════════════════════════
app.get("/cars", async (req, res) => {
  try {
    const cars = await (await getCollection("Cars")).find().toArray();

    res.json(cars);
  } catch (error) {
    console.error("Failed to fetch cars:", error);
    res.status(500).json({ error: "Failed to fetch cars" });
  }
});

app.get("/api/cars", async (req, res) => {
  try {
    const cars = await (await getCollection("Cars")).find().toArray();

    res.json(cars);
  } catch (error) {
    console.error("Failed to fetch cars:", error);
    res.status(500).json({ error: "Failed to fetch cars" });
  }
});

app.get("/api/cars/:id", async (req, res) => {
  try {
    const car = await (await getCollection("Cars"))
      .findOne({ _id: new mongoose.Types.ObjectId(req.params.id) });

    if (!car) {
      return res.status(404).json({ error: "Car not found" });
    }

    res.json(car);
  } catch (error) {
    console.error("Failed to fetch car:", error);
    res.status(500).json({ error: "Failed to fetch car" });
  }
});

app.post("/api/cars", async (req, res) => {
  try {
    const result = await (await getCollection("Cars")).insertOne(req.body);

    res.status(201).json({ id: result.insertedId, ...req.body });
  } catch (error) {
    console.error("Failed to create car:", error);
    res.status(500).json({ error: "Failed to create car" });
  }
});

app.patch("/api/cars/:id", async (req, res) => {
  try {
    const result = await (await getCollection("Cars"))
      .updateOne(
        { _id: new mongoose.Types.ObjectId(req.params.id) },
        { $set: req.body }
      );

    if (result.matchedCount === 0) {
      return res.status(404).json({ error: "Car not found" });
    }

    res.json({ success: true, id: req.params.id });
  } catch (error) {
    console.error("Failed to update car:", error);
    res.status(500).json({ error: "Failed to update car" });
  }
});

app.delete("/api/cars/:id", async (req, res) => {
  try {
    const result = await (await getCollection("Cars"))
      .deleteOne({ _id: new mongoose.Types.ObjectId(req.params.id) });

    if (result.deletedCount === 0) {
      return res.status(404).json({ error: "Car not found" });
    }

    res.json({ success: true });
  } catch (error) {
    console.error("Failed to delete car:", error);
    res.status(500).json({ error: "Failed to delete car" });
  }
});

// ═══════════════════════════════════════════════════════════════
// BOOKINGS ENDPOINTS
// ═══════════════════════════════════════════════════════════════
app.post("/api/bookings", async (req, res) => {
  try {
    const carId = req.body?.carId;
    const requestedStart = parseDateOnly(req.body?.start_date);
    const requestedEnd = parseDateOnly(req.body?.end_date);

    if (!carId || !requestedStart || !requestedEnd) {
      return res.status(400).json({ error: "carId, start_date and end_date are required" });
    }

    if (requestedStart > requestedEnd) {
      return res.status(400).json({ error: "start_date must be before or equal to end_date" });
    }

    const existingBookings = await (await getCollection("Bookings"))
      .find({
        carId,
        status: { $nin: ["cancelled", "rejected"] }
      })
      .toArray();

    const hasOverlap = existingBookings.some((existing) => {
      const existingRange = getBookingRange(existing);
      if (!existingRange) return false;
      return requestedStart <= existingRange.end && requestedEnd >= existingRange.start;
    });

    if (hasOverlap) {
      return res.status(409).json({ error: "Car not available for selected dates" });
    }

    const booking = {
      ...req.body,
      start_date: toIsoDate(requestedStart),
      end_date: toIsoDate(requestedEnd),
      createdAt: new Date(),
      status: "pending"
    };

    const result = await (await getCollection("Bookings")).insertOne(booking);

    res.status(201).json({ id: result.insertedId, ...booking });
  } catch (error) {
    console.error("Failed to create booking:", error);
    res.status(500).json({ error: "Failed to create booking" });
  }
});

app.get("/api/bookings", async (req, res) => {
  try {
    const query = {};
    if (req.query.userId) {
      query.userId = req.query.userId;
    }
    if (req.query.carId) {
      query.carId = req.query.carId;
      // Overlap checks should ignore cancelled/rejected bookings.
      query.status = { $nin: ["cancelled", "rejected"] };
    }

    const bookings = await (await getCollection("Bookings")).find(query).toArray();

    res.json(bookings);
  } catch (error) {
    console.error("Failed to fetch bookings:", error);
    res.status(500).json({ error: "Failed to fetch bookings" });
  }
});

app.get("/api/bookings/:id", async (req, res) => {
  try {
    const booking = await (await getCollection("Bookings"))
      .findOne({ _id: new mongoose.Types.ObjectId(req.params.id) });

    if (!booking) {
      return res.status(404).json({ error: "Booking not found" });
    }

    res.json(booking);
  } catch (error) {
    console.error("Failed to fetch booking:", error);
    res.status(500).json({ error: "Failed to fetch booking" });
  }
});

app.patch("/api/bookings/:id", async (req, res) => {
  try {
    const result = await (await getCollection("Bookings"))
      .updateOne(
        { _id: new mongoose.Types.ObjectId(req.params.id) },
        { $set: { ...req.body, updatedAt: new Date() } }
      );

    if (result.matchedCount === 0) {
      return res.status(404).json({ error: "Booking not found" });
    }

    res.json({ success: true, id: req.params.id });
  } catch (error) {
    console.error("Failed to update booking:", error);
    res.status(500).json({ error: "Failed to update booking" });
  }
});

// ═══════════════════════════════════════════════════════════════
// USER/AUTH ENDPOINTS
// ═══════════════════════════════════════════════════════════════
app.post("/api/login", async (req, res) => {
  try {
    const { email, password, name, role } = req.body;
    const normalizedEmail = typeof email === "string" ? email.trim().toLowerCase() : "";
    const normalizedName = typeof name === "string" ? name.trim() : "";

    if (!normalizedEmail || !normalizedName || !role) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    if (role === "owner" && password !== OWNER_PASSWORD) {
      return res.status(401).json({ error: "Invalid owner credentials" });
    }

    // For demo purposes, we'll create/find users by email
    // In production, implement proper authentication with hashed passwords
    const users = await getCollection("Users");
    let user = await users.findOne({ email: normalizedEmail });

    if (!user) {
      // Create new user
      const result = await users.insertOne({
          email: normalizedEmail,
          name: normalizedName,
          role,
          createdAt: new Date()
        });

      user = {
        _id: result.insertedId,
        email: normalizedEmail,
        name: normalizedName,
        role,
        createdAt: new Date()
      };
    }

    res.json({
      id: user._id,
      email: user.email,
      name: user.name,
      role: user.role
    });
  } catch (error) {
    console.error("Login failed:", error);
    res.status(500).json({ error: "Login failed" });
  }
});

async function startServer() {
  try {
    await mongoose.connect(MONGODB_URI);
    databaseMode = "mongo";
    console.log("MongoDB Connected");

    app.listen(PORT, "0.0.0.0", () => {
      console.log(`Server running on port ${PORT}`);
      console.log(`Frontend URL: ${FRONTEND_URL}`);
    });
  } catch (error) {
    console.error("MongoDB connection failed, using memory fallback:", error.message);
    databaseMode = "memory";
    seedMemoryData();

    app.listen(PORT, "0.0.0.0", () => {
      console.log(`Server running on port ${PORT} in memory fallback mode`);
      console.log(`Frontend URL: ${FRONTEND_URL}`);
    });
  }
}

startServer();