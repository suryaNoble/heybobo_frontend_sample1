// otp.service.js

import { UserOTP } from "../model/user/userOtp.js";

import twilio from "twilio";
import dotenv from "dotenv";
dotenv.config();

const accountSid = process.env.ACCOUNT_SID;
const authToken = process.env.AUTH_TOKEN;
const serviceSid = process.env.SERVICE_SID;

const client = twilio(accountSid, authToken);

export const sendOTPViaTwilio = async (phone) => {
  const otp = Math.floor(1000 + Math.random() * 9000); // 4-digit OTP

  // Send SMS via Twilio (NOT using Verify)
  await client.messages.create({
    body: `Your OTP is ${otp}`,
    from: process.env.TWILIO_PHONE_NUMBER,
    to: phone,
  });
//   console.log(otp);

//   Save or update OTP in MongoDB
    await UserOTP.findOneAndUpdate(
      { phone },
      { otp, createdAt: new Date() },
      { upsert: true, new: true }
    );

  return otp; 
};
