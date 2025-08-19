// import mongoose from "mongoose";

// const userdetailsSchema = new mongoose.Schema(
//   {
//     userId: {
//       type: String,
//       required: true,
//       unique: true,
//     },
//     email: {
//       type: String,
//       required: true,
//       unique: true,
//     },
//     dob: {
//       type: String,
//       required: true,
//     },
//     gender: {
//       type: String,
//       required: true,
//     },
//   },
//   { timestamps: true }
// );

// export default mongoose.model("UserDetails", userdetailsSchema);


import mongoose from "mongoose";


const userdetailsSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", // <-- This creates a reference to the User model
      required: true,
      unique: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    dob: {
      type: String,
      required: true,
    },
    gender: {
      type: String,
      required: true,
    },
     age: {
      type: Number, // newly added field
      required: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model("UserDetails", userdetailsSchema);
