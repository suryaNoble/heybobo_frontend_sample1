import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();


export const authorization = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    // console.log('is it coming here while refresh');
    // console.log(req.headers);
    
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ error: "Missing or malformed token" });
    }

    const token = authHeader.split(" ")[1];
    // console.log('auth token',token);
    
    const decodedToken = jwt.verify(token, process.env.ACCESS_SECRET);

    // console.log("decodedToken",decodedToken);
    
    req.user = {
      _id: decodedToken.user._id,
      phone: decodedToken.user.phone,
    };

    next();
  } catch (error) {
    console.error("JWT verification failed:", error.message);
    return res.status(401).json({ error: "Authentication failed" });
  }
};
