import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cors from "cors";
import userRoutes from "./routes/userRoutes.js";

dotenv.config();

const app = express();

// ✅ Enable CORS for all origins (or you can restrict to your frontend)
app.use(cors({ origin: "*" }));

// ✅ Body parser
app.use(express.json());

// MongoDB connection
mongoose
  .connect(process.env.MONGO)
  .then(() => console.log("✔ Mongo Connected"))
  .catch((err) => console.log("❌ Mongo Error:", err));

// Routes
app.use("/api/users", userRoutes);

app.listen(5000, () => console.log("Server running on port 5000"));
