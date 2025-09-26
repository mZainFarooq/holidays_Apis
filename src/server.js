// server.js
import app from "./app.js";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import { fetchAndSaveHolidays } from "./utils/holidaySeeder.js";
import { fetchAndUpdateHolidays } from "./utils/holidayUpdater.js";

dotenv.config();

connectDB();

const PORT = process.env.PORT || 5000;

app.listen(PORT, (err) => {
  if (err) {
    console.error("❌ Server failed to start:", err);
    process.exit(1);
  }
  console.log(`✅ Server running on http://localhost:${PORT}`);
  // fetchAndUpdateHolidays();
});
