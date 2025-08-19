// models/UserOTP.js
import mongoose from "mongoose";

const userOTPSchema = new mongoose.Schema({
  phone: {
    type: String,
    required: true,
    unique: true,
  },
  otp: {
    type: String,
    required: true,
  },
  createdAt: {
    type: Date,
    expires: 300,
    default: Date.now,
  }, // auto delete after 5 min
});

export const UserOTP = mongoose.model("UserOTP", userOTPSchema);
