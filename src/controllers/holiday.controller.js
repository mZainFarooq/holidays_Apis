import Holiday from "../models/holiday.model.js";

// GET holidays by country
export const getHolidaysByCountry = async (req, res) => {
  try {
    const { countryCode } = req.params;

    const holidays = await Holiday.findOne({ countryCode });

    if (!holidays) {
      return res.status(404).json({
        success: false,
        message: `No holidays found for country code: ${countryCode}`,
      });
    }

    res.status(200).json({
      success: true,
      data: holidays,
    });
  } catch (error) {
    console.error("Error in getHolidaysByCountry:", error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

// POST new holiday
export const createHoliday = async (req, res) => {
  try {
    const { country, countryCode, holidays } = req.body;

    const newHoliday = new Holiday({
      country,
      countryCode,
      holidays,
    });

    await newHoliday.save();

    res.status(201).json({
      success: true,
      data: newHoliday,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

export const updateHolidays = async (req, res) => {
  try {
    const { countryCode, holidays } = req.body;

    if (!countryCode || !holidays || !Array.isArray(holidays)) {
      return res.status(400).json({
        success: false,
        message: "countryCode and holidays (array) are required",
      });
    }

    // Find and update
    const updatedHoliday = await Holiday.findOneAndUpdate(
      { countryCode },
      {
        $push: { holidays: { $each: holidays } }, // 👈 push multiple holidays
        $set: { lastUpdated: new Date() }, // 👈 update lastUpdated timestamp
      },
      { new: true } // return updated doc
    );

    if (!updatedHoliday) {
      return res.status(404).json({
        success: false,
        message: `No holiday record found for countryCode: ${countryCode}`,
      });
    }

    res.status(200).json({
      success: true,
      data: updatedHoliday,
    });
  } catch (error) {
    console.error("Error in updateHolidays:", error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};
