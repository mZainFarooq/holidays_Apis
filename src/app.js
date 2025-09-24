// app.js
import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import holidayRoutes from "./routes/holiday.routes.js";
import errorHandler from "./middlewares/errorHandler.js";

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

// Base URL
const BASE_URL = process.env.BASE_URL || "/api/v1";

// Routes
app.use(BASE_URL + "/holidays", holidayRoutes);

// Error handler
app.use(errorHandler);

export default app;
