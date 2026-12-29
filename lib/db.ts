import mongoose from "mongoose";

export async function connectDB() {
  if (mongoose.connection.readyState === 1) return;

  const url = process.env.MONGO_URL;
  if (!url) throw new Error("MONGO_URL is missing in .env");

  await mongoose.connect(url, { serverSelectionTimeoutMS: 8000 });
}
