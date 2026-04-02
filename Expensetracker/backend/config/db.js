const mongoose = require("mongoose");

const connectDB = async () => {
  const uri = process.env.MONGO_URI;
  try {
    await mongoose.connect(uri, {});
    console.log("MongoDB connected");
    return;
  } catch (err) {
    console.error("Error connecting to MongoDB", err);

    // If DNS for 'mongo' fails in local dev (docker host name), retry using localhost
    const isNameNotFound =
      err && (err.code === "ENOTFOUND" || (err.message && err.message.includes("getaddrinfo ENOTFOUND")));

    if (isNameNotFound && uri && uri.includes("mongo")) {
      try {
        const fallbackUri = uri.replace(/mongo(?=:\/\/|:)/g, "127.0.0.1");
        console.log("Retrying MongoDB connection using fallback host:", fallbackUri);
        await mongoose.connect(fallbackUri, {});
        console.log("MongoDB connected (fallback)");
        return;
      } catch (err2) {
        console.error("Fallback connection failed", err2);
      }
    }

    process.exit(1);
  }
};

module.exports = connectDB;
