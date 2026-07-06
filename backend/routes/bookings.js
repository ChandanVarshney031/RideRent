import express from "express";
import Booking from "../models/Booking.js";
import { auth, admin } from "../middleware/auth.js";

const router = express.Router();

// Get bookings
router.get("/", auth, async (req, res) => {
  try {
    if (req.user.role === "Admin") {
      const bookings = await Booking.find();
      res.json(bookings);
    } else {
      const bookings = await Booking.find({ userEmail: req.user.email });
      res.json(bookings);
    }
  } catch (error) {
    console.error("Fetch bookings error:", error);
    res.status(500).json({ message: "Server error retrieving reservations." });
  }
});

// Get all bookings for a specific car (public - for calendar/availability checks)
router.get("/car/:carId", async (req, res) => {
  try {
    const bookings = await Booking.find({ carId: req.params.carId, status: { $ne: "Cancelled" } });
    res.json(bookings);
  } catch (error) {
    console.error("Fetch car bookings error:", error);
    res.status(500).json({ message: "Server error checking vehicle availability." });
  }
});

// Locate rentals by email lookup (public/guest lookup fallback)
router.get("/lookup", async (req, res) => {
  try {
    const { email } = req.query;
    if (!email) {
      return res.status(400).json({ message: "Search email is required." });
    }
    const bookings = await Booking.find({ userEmail: email.trim().toLowerCase() });
    res.json(bookings);
  } catch (error) {
    console.error("Lookup bookings error:", error);
    res.status(500).json({ message: "Server error searching reservations." });
  }
});

// Create booking
router.post("/", auth, async (req, res) => {
  try {
    const { carId, carName, startDate, endDate, totalDays, totalPrice, paymentMethod } = req.body;
    
    const bookingId = `booking-${Math.floor(100000 + Math.random() * 900000)}`;

    const booking = new Booking({
      bookingId,
      carId,
      carName,
      userEmail: req.user.email,
      userName: req.user.name,
      startDate,
      endDate,
      totalDays: parseInt(totalDays),
      totalPrice: parseFloat(totalPrice),
      status: "Confirmed",
      paymentStatus: "Paid",
      paymentMethod: paymentMethod || "Credit Card"
    });

    await booking.save();
    res.status(201).json(booking);
  } catch (error) {
    console.error("Create booking error:", error);
    res.status(500).json({ message: "Server error creating reservation." });
  }
});

// Cancel booking (guarded - Owner or Admin)
router.put("/:id/cancel", auth, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ message: "Reservation record not found." });
    }

    // Check if user is the booking owner or Admin
    if (booking.userEmail !== req.user.email && req.user.role !== "Admin") {
      return res.status(403).json({ message: "Unauthorized cancellation request." });
    }

    booking.status = "Cancelled";
    await booking.save();
    res.json(booking);
  } catch (error) {
    console.error("Cancel booking error:", error);
    res.status(500).json({ message: "Server error cancelling reservation." });
  }
});

// Admin status manager
router.put("/:id/status", auth, admin, async (req, res) => {
  try {
    const { status, paymentStatus } = req.body;
    const booking = await Booking.findById(req.params.id);
    
    if (!booking) {
      return res.status(404).json({ message: "Reservation record not found." });
    }

    if (status) booking.status = status;
    if (paymentStatus) booking.paymentStatus = paymentStatus;

    await booking.save();
    res.json(booking);
  } catch (error) {
    console.error("Update booking status error:", error);
    res.status(500).json({ message: "Server error modifying reservation metadata." });
  }
});

export default router;
