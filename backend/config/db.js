import mongoose from "mongoose";

const connectDB = async () => {
  try {
    // Now pulling the URI dynamically from your .env file
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ Connected to MongoDB");
  } catch (err) {
    console.error("❌ MongoDB connection error:", err);
    process.exit(1);
  }
};

export default connectDB;
