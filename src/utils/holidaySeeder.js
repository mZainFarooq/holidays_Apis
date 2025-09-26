import dotenv from "dotenv";
import axios from "axios";
import { countries } from "./countriesData.js";

dotenv.config();

const YEAR = 2025;

export async function fetchAndSaveHolidays() {
  for (const { countryCode, name } of countries) {
    try {
      // 👇 Step 1: check if already exists
      const checkUrl = `http://localhost:5000/api/v1/holidays/${countryCode}`;
      let exists = false;

      try {
        const res = await axios.get(checkUrl);
        if (res.data?.success && res.data?.data) {
          exists = true;
        }
      } catch (err) {
        // agar not found (404) mila to koi issue nahi
        exists = false;
      }

      if (exists) {
        console.log(`⏩ Skipped ${name} (${countryCode}) → already exists`);
        continue; // next country
      }

      // 👇 Step 2: Fetch holidays if not exists
      const url = `https://date.nager.at/api/v3/PublicHolidays/${YEAR}/${countryCode}`;
      const { data } = await axios.get(url);

      const payload = {
        country: name,
        countryCode,
        holidays: data,
      };

      // 👇 Step 3: Save
      await axios.post("http://localhost:5000/api/v1/holidays", payload);
      console.log(`✅ Saved holidays for ${name} (${countryCode})`);
    } catch (err) {
      console.error(`❌ Error for ${name} (${countryCode}):`, err.message);
    }
  }

  console.log("🎉 All countries processed!");
}
