import mongoose from "mongoose";

const holidayItemSchema = new mongoose.Schema({
  date: { type: String, required: true },
  localName: { type: String, required: true },
  name: { type: String, required: true },
  countryCode: { type: String, required: true },
  fixed: { type: Boolean, default: false },
  global: { type: Boolean, default: false },
  counties: { type: [String], default: null },
  launchYear: { type: Number, default: null },
  types: { type: [String], default: [] },
});

const holidaySchema = new mongoose.Schema({
  country: { type: String, required: true },
  countryCode: { type: String, required: true },
  holidays: [holidayItemSchema],
  lastUpdated: { type: Date, default: Date.now },
});

const Holiday = mongoose.model("Holiday", holidaySchema);
export default Holiday;
