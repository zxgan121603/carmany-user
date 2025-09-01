import mongoose, { Schema, model, models } from "mongoose";

const InspectionScoreSchema = new Schema({
  Front: {
    score: { type: Number },
    pic: { type: String }
  },
  Right: {
    score: { type: Number },
    pic: { type: String }
  },
  Left: {
    score: { type: Number },
    pic: { type: String }
  },
  Back: {
    score: { type: Number },
    pic: { type: String }
  }
});

const CarSchema = new Schema(
  {
    Model: { type: String, required: true },
    Pic_1: { type: String },
    Pic_2: { type: String },
    "Engine CC": { type: Number },
    "Year Released": { type: Date },
    "Mileage per KM": { type: Number },
    "Horse Power": { type: Number },
    Transmission: { type: String },
    "Registration Date": { type: Date },
    "Principal Warranty": { type: String },
    "Fuel Type": { type: String },
    "Fuel Consumption per KM": { type: Number },
    "Torque RPM": { type: Number },
    Cylinders: { type: Number },
    Seat: { type: Number },
    "Price RM": { type: Number },
    "Original Price RM": { type: Number },
    "Discounted Price RM": { type: Number },
    Engine: { type: String },
    Drivetrain: { type: String },
    "Exterior Color": { type: String },
    "Interior Color": { type: String },
    Accident: { type: String },
    "Previous Owner": { type: Number },
    "Service Records": { type: String },
    "Inspection Score": InspectionScoreSchema
  },
  { 
    timestamps: true,
    collection: "Carlist" // ← ADD THIS LINE
  }
);

// Prevent model overwrite upon hot-reload in dev
const Car = models.Car || model("Car", CarSchema);

export default Car;