import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import authRoutes from "./routes/auth.js";
import userRoutes from "./routes/user.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(
  cors({
    origin: "http://localhost:3000",
  })
);
app.use(express.json());

app.get("/", (_req, res) => {
  res.json({ message: "Lumio API is running" });
});

app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes);

connectDB();

app.listen(PORT, () => {
  console.log(`Lumio backend running on port ${PORT}`);
});
