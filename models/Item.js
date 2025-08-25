import mongoose from "mongoose";

const itemSchema = new mongoose.Schema({
  title: String,
  description: String,
  location: String,
  type: { type: String, enum: ["lost", "found"] },
  date: { type: Date, default: Date.now }
});

export default mongoose.model("Item", itemSchema);
