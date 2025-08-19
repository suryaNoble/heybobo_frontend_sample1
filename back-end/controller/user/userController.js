import userModel from "../../model/user/userModel.js";
import { UserOTP } from "../../model/user/userOtp.js";
import { sendOTPViaTwilio } from "../../service/otp.service.js";
import bcrypt from "bcrypt";
import { createToken } from "../../utils/createToken.js";
import userDetailsModels from "../../model/user/userDetailsModels.js";

export const createOtp = async (req, res) => {
  const { phone } = req.body;
  try {
    const users = await userModel.find();

    const matchedUser = users.find((user) =>
      bcrypt.compareSync(phone, user.phone)
    );
    // console.log('matcheduser',matchedUser);

    if (matchedUser) {
      const token = createToken(matchedUser);
      //   console.log(token);

      return res
        .cookie("refreshToken", token.refreshToken, {
          httpOnly: true,
          //   secure: true, // ⚠️ Set to true in production (HTTPS)
          secure: process.env.NODE_ENV === "production" ? true : false,
          //   sameSite: "Strict", // or "Lax" depending on your use case
          sameSite: process.env.NODE_ENV === "production" ? "Strict" : "Lax",
          maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
        })
        .status(200)
        .json({
          status: "success",
          accessToken: token.accessToken,
          message: "user login successfull",
        });
    } else {
      await sendOTPViaTwilio(phone);
      return res.status(200).json({ message: "OTP sent successfully" });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const verifyOtp = async (req, res) => {
  try {
    const { phone, otp } = req.body;

    const record = await UserOTP.findOne({ phone });

    if (!record) return res.status(400).json({ message: "No OTP found" });

    if (record.otp === otp) {
      // optionally delete OTP now
      await UserOTP.deleteOne({ phone });
      return res.status(200).json({ message: "OTP verified successfully" });
    }

    return res.status(400).json({ message: "Invalid OTP" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
export const createAccount = async (req, res) => {
  try {
    const { name, mobile } = req.body;

    if (!name) {
      return res
        .status(400)
        .json({ status: "failure", message: "Please add the username" });
    }

    if (!mobile) {
      return res
        .status(400)
        .json({ status: "failure", message: "Mobile number not found" });
    }

    const salt = bcrypt.genSaltSync(10); // or use `await bcrypt.genSalt(10)`
    const hash = bcrypt.hashSync(mobile, salt); // consider hashing the OTP or password, not phone number

    const user = new userModel({
      phone: hash,
      username: name,
      verified: true,
    });

    await user.save();

    console.log("userdetails after", user);
    const token = createToken(user);

    return res
      .cookie("refreshToken", token.refreshToken, {
        httpOnly: true,
        //   secure: true, // ⚠️ Set to true in production (HTTPS)
        secure: process.env.NODE_ENV === "production" ? true : false,
        //   sameSite: "Strict", // or "Lax" depending on your use case
        sameSite: process.env.NODE_ENV === "production" ? "Strict" : "Lax",
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
      })
      .status(200)
      .json({
        status: "success",
        accessToken: token.accessToken,
        message: "User created successfully",
      });
  } catch (error) {
    console.error("❌ Error in createAccount:", error.message);
    if (!res.headersSent) {
      return res.status(500).json({ status: "error", message: error.message });
    }
  }
};

export const getuserdetails = async (req, res) => {
  try {
    const { _id, phone } = req.user;

    // console.log('requestuser',req.user);

    const user = await userModel.find({ _id });
    // console.log(user);

    return res.status(200).json({ status: "success", data: user });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const createUserDetails = async (req, res) => {
  try {
    if (!req.user || !req.user._id) {
      return res.status(401).json({
        status: "failure",
        message: "Unauthorized: you must be logged in",
      });
    }

    const id = req.user._id;
    const { dob, gender, email } = req.body;

    if (!dob || !gender || !email) {
      return res.status(400).json({
        status: "failure",
        message: "Please fill all required fields (dob, gender, email)",
      });
    }

    const user = await userModel.findById(id);
    if (!user) {
      return res.status(400).json({
        status: "failure",
        message: "User not found. Please register first.",
      });
    }

    const existingDetails = await userDetailsModels.findOne({ userId: id });
    if (existingDetails) {
      return res.status(409).json({
        status: "failure",
        message: "User details already exist.",
      });
    }

    // Calculate age from dob
    const birthDate = new Date(dob);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }

    // Create and save user details with age
    const userDetails = new userDetailsModels({
      userId: id,
      dob,
      gender,
      email,
      age, // now stored in DB
    });

    await userDetails.save();

    return res.status(201).json({
      status: "success",
      message: "User details created successfully",
      data: userDetails,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      status: "failure",
      message: "Server error",
    });
  }
};
