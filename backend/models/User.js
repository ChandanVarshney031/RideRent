import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true },
  name: { type: String, required: true },
  role: { type: String, default: "User", enum: ["User", "Admin"] }
}, { timestamps: true });

export default mongoose.model("User", userSchema);
