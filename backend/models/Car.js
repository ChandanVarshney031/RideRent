import mongoose from "mongoose";

const carSchema = new mongoose.Schema({
  brand: { type: String, required: true },
  model: { type: String, required: true },
  year: { type: Number, required: true },
  category: { type: String, required: true },
  price: { type: Number, required: true },
  fuel: { type: String, required: true },
  transmission: { type: String, required: true },
  seats: { type: Number, required: true },
  rating: { type: Number, default: 5.0 },
  image: { type: String, required: true },
  description: { type: String },
  featured: { type: Boolean, default: false }
}, { timestamps: true });

export default mongoose.model("Car", carSchema);
