const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const protect = require("./middleware/authMiddleware");


dotenv.config();
console.log("MONGO_URI =", process.env.MONGO_URI);

const connectDB = require("./config/db");

connectDB();

const app = express();
app.get("/api/profile", protect, (req,res)=>{
  res.json({
    user:req.user
  });
});

app.use(cors());
app.use(express.json());
app.use(
  "/api/trips",
  require("./routes/tripRoutes")
);
app.get("/", (req, res) => {
  res.send("API Running");
});
app.use("/api/auth",
require("./routes/authRoutes"));
app.use(
  "/api/ai",
  require("./routes/aiRoutes")
);
app.listen(process.env.PORT, () => {
  console.log(`Server Running on ${process.env.PORT}`);
});