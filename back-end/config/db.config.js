import mongoose from "mongoose";
import dotenv from 'dotenv';
dotenv.config()
// dotenv.config({ silent: true });

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ MongoDB connected');
  } catch (err) {
    console.error('❌ MongoDB connection error:', err.message);
    process.exit(1); // Exit process with failure
  }
};

// module.exports = connectDB
export default connectDB
