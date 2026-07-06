import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema({
  bookingId: { type: String, required: true, unique: true },
  carId: { type: mongoose.Schema.Types.ObjectId, ref: "Car", required: true },
  carName: { type: String, required: true },
  userEmail: { type: String, required: true, lowercase: true },
  userName: { type: String, required: true },
  startDate: { type: String, required: true },
  endDate: { type: String, required: true },
  totalDays: { type: Number, required: true },
  totalPrice: { type: Number, required: true },
  status: { type: String, default: "Confirmed", enum: ["Pending", "Confirmed", "Cancelled", "Completed"] },
  paymentStatus: { type: String, default: "Paid", enum: ["Unpaid", "Paid"] },
  paymentMethod: { type: String, default: "Credit Card" }
}, { timestamps: true });

export default mongoose.model("Booking", bookingSchema);
