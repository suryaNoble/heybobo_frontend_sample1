import express from "express";
import jwt from "jsonwebtoken";
import { createToken } from "../../utils/createToken.js";
const router = express.Router();


router.post("/refresh", (req, res) => {
  const token = req.cookies.refreshToken;
  //   console.log("refresh", token);

  if (!token) {
    return res.status(401).json({ error: "No refresh token provided" });
  }

  try {
    const decoded = jwt.verify(token, process.env.REFRESH_SECRET);
    // console.log('decoded',decoded.user);

    const newToken = createToken(decoded.user);
    // console.log("newToken", newToken);
    return res.json({ accessToken: newToken.accessToken });
  } catch (err) {
    console.error("Refresh token error:", err.message);
    return res.status(403).json({ error: "Invalid or expired refresh token" });
  }
});

export default router;
