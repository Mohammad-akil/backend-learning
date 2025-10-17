import mongoose from "mongoose";
import { DB_NAME } from "../constants.js";

const connectDB = async () => {
  try {
    const conectionInstance = await mongoose.connect(
      `${process.env.MONGODB_URI}/${DB_NAME}`
    );
    console.log(`Connected to MongoDB: ${conectionInstance.connection.host}`);
  } catch (e) {
    console.log("Error connecting to MongoDB:", e);
    process.exit(1);
  }
};

export default connectDB;
