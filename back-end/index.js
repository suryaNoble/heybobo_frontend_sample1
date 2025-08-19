import app from "./app.js";
import connectDB  from "./config/db.config.js";
import dotenv from 'dotenv';
// dotenv.config({ silent: true });
dotenv.config()

const PORT = process.env.PORT || 9090;

connectDB();

app.listen(PORT,() => {
  console.log(`Server running on ${PORT}`);
});
