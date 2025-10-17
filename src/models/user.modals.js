import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      required: true,
      type: String,
      trim: true,
    },
    age: {
      required: true,
      type: Number,
      trim: true,
    },
    email: {
      required: true,
      type: String,
      trim: true,
      unique: true,
    },
    password: {
      required: true,
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

export const User = mongoose.model("User", userSchema);
