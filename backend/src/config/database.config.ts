import mongoose from "mongoose";
export const connectDatabase = async() => {
  // Database connection logic here
  try {
    await mongoose.connect(process.env.MONGO_URI!);
    console.log("Database connected successfully");
  } catch (error) {
    console.error("Database connection failed", error);
    process.exit(1);
  }
};
export default connectDatabase;
