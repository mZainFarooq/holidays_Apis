import express from "express";
import {
  createHoliday,
  getHolidaysByCountry,
  updateHolidays,
} from "../controllers/holiday.controller.js";

const router = express.Router();

// POST: /api/holidays
router.post("/", createHoliday);

// GET: /api/holidays/:code
router.get("/:countryCode", getHolidaysByCountry);

router.put("/", updateHolidays);

export default router;
