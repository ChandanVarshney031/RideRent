import express from "express";
import Car from "../models/Car.js";
import { auth, admin } from "../middleware/auth.js";

const router = express.Router();

// Get all cars
router.get("/", async (req, res) => {
  try {
    const cars = await Car.find();
    res.json(cars);
  } catch (error) {
    console.error("Fetch cars error:", error);
    res.status(500).json({ message: "Server error retrieving cars." });
  }
});

// Get single car
router.get("/:id", async (req, res) => {
  try {
    const car = await Car.findById(req.params.id);
    if (!car) {
      return res.status(404).json({ message: "Vehicle record not found." });
    }
    res.json(car);
  } catch (error) {
    console.error("Fetch car error:", error);
    res.status(500).json({ message: "Server error retrieving vehicle details." });
  }
});

// Add new vehicle (Any logged-in user)
router.post("/", auth, async (req, res) => {
  try {
    const { brand, model, year, category, price, fuel, transmission, seats, image, description, featured } = req.body;
    
    const car = new Car({
      brand,
      model,
      year: parseInt(year),
      category,
      price: parseFloat(price),
      fuel,
      transmission,
      seats: parseInt(seats),
      image,
      description,
      featured: !!featured
    });

    await car.save();
    res.status(201).json(car);
  } catch (error) {
    console.error("Create car error:", error);
    res.status(500).json({ message: "Server error adding new vehicle." });
  }
});

// Modify vehicle details (Admin only)
router.put("/:id", auth, admin, async (req, res) => {
  try {
    const { brand, model, year, category, price, fuel, transmission, seats, image, description, featured } = req.body;
    
    const car = await Car.findByIdAndUpdate(
      req.params.id,
      {
        brand,
        model,
        year: parseInt(year),
        category,
        price: parseFloat(price),
        fuel,
        transmission,
        seats: parseInt(seats),
        image,
        description,
        featured: !!featured
      },
      { new: true }
    );

    if (!car) {
      return res.status(404).json({ message: "Vehicle record not found." });
    }

    res.json(car);
  } catch (error) {
    console.error("Update car error:", error);
    res.status(500).json({ message: "Server error modifying vehicle details." });
  }
});

// Delete vehicle from fleet (Admin only)
router.delete("/:id", auth, admin, async (req, res) => {
  try {
    const car = await Car.findByIdAndDelete(req.params.id);
    if (!car) {
      return res.status(404).json({ message: "Vehicle record not found." });
    }
    res.json({ message: "Vehicle record deleted from registry." });
  } catch (error) {
    console.error("Delete car error:", error);
    res.status(500).json({ message: "Server error deleting vehicle from fleet." });
  }
});

export default router;
