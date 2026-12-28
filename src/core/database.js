const mongoose = require("mongoose");

async function connectDatabase() {
  const mongoUrl = process.env.MONGO_URL;
  if (!mongoUrl) {
    console.warn("MONGO_URL is not set. Database features are disabled.");
    return;
  }

  mongoose.connection.on("connected", () => {
    console.log("MongoDB connected.");
  });

  mongoose.connection.on("error", (err) => {
    console.error("MongoDB connection error:", err.message);
  });

  mongoose.connection.on("disconnected", () => {
    console.warn("MongoDB disconnected.");
  });

  await mongoose.connect(mongoUrl, {
    serverSelectionTimeoutMS: 10000,
    family: 4,
  });
}

module.exports = { connectDatabase };
