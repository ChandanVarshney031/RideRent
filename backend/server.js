import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

import authRoutes from "./routes/auth.js";
import carRoutes from "./routes/cars.js";
import bookingRoutes from "./routes/bookings.js";
import reviewRoutes from "./routes/reviews.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/cars", carRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/reviews", reviewRoutes);

// Health Check / Welcome Endpoint
app.get("/", (req, res) => {
  res.json({ message: "RideRent REST API is running successfully." });
});

// Connect to MongoDB & Start Server
const mongoUri = process.env.MONGO_URI || "mongodb://localhost:27017/riderent";

console.log(`Connecting to MongoDB at ${mongoUri}...`);
mongoose
  .connect(mongoUri)
  .then(() => {
    console.log("Successfully connected to MongoDB.");
    app.listen(PORT, () => {
      console.log(`Express server is listening on port ${PORT}.`);
    });
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err);
    process.exit(1);
  });
