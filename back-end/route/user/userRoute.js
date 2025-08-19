import express from "express";
import {
  createAccount,
  createOtp,
  verifyOtp,
  getuserdetails,
  createUserDetails,
} from "../../controller/user/userController.js";
import { authorization } from "../../middleware/authorization.js";

const userRoute = express.Router();

userRoute.post("/createaccount", createOtp);
userRoute.post("/verifyotp", verifyOtp);
userRoute.post("/createuser", createAccount);
userRoute.get("/userdata", authorization, getuserdetails);
userRoute.post("/userdetails", authorization, createUserDetails);

export default userRoute;
