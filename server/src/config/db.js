const mongoose = require("mongoose");

async function connectDB() {
  const { MONGODB_URI } = process.env;

  if (!MONGODB_URI) {
    console.error("MONGODB_URI is missing. Set it in the server environment before starting the server.");
    process.exit(1);
  }

  await mongoose.connect(MONGODB_URI);
}

module.exports = connectDB;
