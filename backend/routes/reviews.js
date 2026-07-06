import express from "express";
import Review from "../models/Review.js";
import Car from "../models/Car.js";

const router = express.Router();

// Get reviews for specific car
router.get("/car/:carId", async (req, res) => {
  try {
    const reviews = await Review.find({ carId: req.params.carId }).sort({ date: -1 });
    res.json(reviews);
  } catch (error) {
    console.error("Fetch reviews error:", error);
    res.status(500).json({ message: "Server error retrieving reviews." });
  }
});

// Add new review
router.post("/", async (req, res) => {
  try {
    const { carId, userName, rating, comment } = req.body;

    const review = new Review({
      carId,
      userName,
      rating: parseInt(rating),
      comment
    });

    await review.save();

    // Recalculate average rating of the car
    const carReviews = await Review.find({ carId });
    const sum = carReviews.reduce((acc, r) => acc + r.rating, 0);
    const avg = carReviews.length > 0 ? sum / carReviews.length : 5.0;
    
    // Round to 1 decimal place and update car
    const updatedRating = Math.round(avg * 10) / 10;
    await Car.findByIdAndUpdate(carId, { rating: updatedRating });

    res.status(201).json(review);
  } catch (error) {
    console.error("Create review error:", error);
    res.status(500).json({ message: "Server error posting review." });
  }
});

export default router;
