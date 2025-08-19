// models/moduleModel.js
import mongoose from "mongoose";

const moduleSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true, // auto adds createdAt and updatedAt
  }
);

export default mongoose.model("Module", moduleSchema, "module"); // will map to 'module' collection
