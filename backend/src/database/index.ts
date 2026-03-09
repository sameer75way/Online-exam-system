import mongoose from "mongoose";
import { env } from "../config/env";

export const connectDatabase = async (): Promise<void> => {
  try {
    await mongoose.connect(env.MONGO_URI);

    console.log("MongoDB Connected");
  } catch (error) {
    console.error("Database connection failed");

    process.exit(1);
  }
};