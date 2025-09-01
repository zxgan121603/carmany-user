import mongoose, { Document, Schema } from 'mongoose';

export interface IInspectionScore {
  score: number;
  pic: string;
}

export interface ISubmittedCar extends Document {
  Model: string;
  Pic_1: string;
  Pic_2: string;
  "Engine CC": number;
  "Year Released": string;
  "Mileage per KM": number;
  "Horse Power": number;
  Transmission: string;
  "Registration Date": string;
  "Principal Warranty": string;
  "Fuel Type": string;
  "Fuel Consumption per KM": number;
  "Torque RPM": number;
  Cylinders: number;
  Seat: number;
  "Price RM": number;
  Engine: string;
  Drivetrain: string;
  "Exterior Color": string;
  "Interior Color": string;
  Accident: string;
  "Previous Owner": number;
  "Service Records": string;
  "Inspection Score": {
    Front: IInspectionScore;
    Right: IInspectionScore;
    Left: IInspectionScore;
    Back: IInspectionScore;
  };
  createdAt: Date;
}

const InspectionScoreSchema = new Schema({
  score: { type: Number, required: true },
  pic: { type: String, required: true }
});

const SubmittedCarSchema = new Schema({
  Model: { type: String, required: true },
  Pic_1: { type: String, required: true },
  Pic_2: { type: String, required: true },
  "Engine CC": { type: Number, required: true },
  "Year Released": { type: String, required: true },
  "Mileage per KM": { type: Number, required: true },
  "Horse Power": { type: Number, required: true },
  Transmission: { type: String, required: true },
  "Registration Date": { type: String, required: true },
  "Principal Warranty": { type: String, required: true },
  "Fuel Type": { type: String, required: true },
  "Fuel Consumption per KM": { type: Number, required: true },
  "Torque RPM": { type: Number, required: true },
  Cylinders: { type: Number, required: true },
  Seat: { type: Number, required: true },
  "Price RM": { type: Number, required: true },
  Engine: { type: String, required: true },
  Drivetrain: { type: String, required: true },
  "Exterior Color": { type: String, required: true },
  "Interior Color": { type: String, required: true },
  Accident: { type: String, required: true },
  "Previous Owner": { type: Number, required: true },
  "Service Records": { type: String, required: true },
  "Inspection Score": {
    Front: { type: InspectionScoreSchema, required: true },
    Right: { type: InspectionScoreSchema, required: true },
    Left: { type: InspectionScoreSchema, required: true },
    Back: { type: InspectionScoreSchema, required: true }
  },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.models.SubmittedCar || mongoose.model<ISubmittedCar>('SubmittedCar', SubmittedCarSchema, 'Submitted_carlist');