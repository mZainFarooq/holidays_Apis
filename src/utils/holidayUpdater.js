import dotenv from "dotenv";
import axios from "axios";
import { countries } from "./countriesData.js";

dotenv.config();

const YEAR = 2030;

export async function fetchAndUpdateHolidays() {
  for (const { countryCode, name } of countries) {
    try {
      // External API se holidays fetch karo
      const url = `https://date.nager.at/api/v3/PublicHolidays/${YEAR}/${countryCode}`;
      const { data } = await axios.get(url);

      // PUT API ka payload
      const payload = {
        countryCode,
        holidays: data,
      };

      // Ab apni local API pe PUT request
      await axios.put("http://localhost:5000/api/v1/holidays", payload);

      console.log(`✅ Updated holidays for ${name} (${countryCode})`);
    } catch (err) {
      console.error(`❌ Error for ${name} (${countryCode}):`, err.message);
    }
  }

  console.log("🎉 All countries processed with PUT!");
}
