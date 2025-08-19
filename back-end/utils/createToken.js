import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

const ACCESS_SECRET = process.env.ACCESS_SECRET;
const REFRESH_SECRET = process.env.REFRESH_SECRET;

export const createToken = (user) => {
  console.log("tokendata", user);
  const accessToken = jwt.sign({ user }, ACCESS_SECRET, {
    expiresIn: "1d",
  });
  const refreshToken = jwt.sign({ user }, REFRESH_SECRET, {
    expiresIn: "7d",
  });

  return { accessToken, refreshToken };
};
