import express from "express";
import cors from "cors";
import xmlparser from "express-xml-bodyparser";
import userRoute from "./route/user/userRoute.js";
import cookieParser from "cookie-parser";

import authRoute from "./route/auth/authRoute.js"
import moduleRoute from "./route/module/moduleRoute.js";


const app = express();
app.use(
  cors({
    origin: "http://localhost:5173", // your frontend URL
    credentials: true, // allow cookies/auth headers if needed
  })
);
app.use(cookieParser());
app.use(express.json());
app.use(xmlparser());

app.use("/v1/api/user", userRoute);
app.use("/v1/api/auth", authRoute); 
app.use("/v1/api/module", moduleRoute);

app.get("/api/test", (req, res) => {
  res.json({ message: "✅ API is working!" });
});

export default app;
