import ApiError from "../utils/apiError.js";

const errorHandler = (err, req, res, next) => {
  // Agar custom ApiError hai
  if (err instanceof ApiError) {
    const body = {
      success: false,
      message: err.message,
      code: err.code || null,
      timestamp: new Date().toISOString(),
    };
    if (err.details) body.details = err.details;

    return res.status(err.statusCode).json(body);
  }

  // Non-ApiError: log and respond with generic structure
  console.error("Unhandled Error:", err);

  const body = {
    success: false,
    message: "Internal Server Error",
    code: "INTERNAL_ERROR",
    timestamp: new Date().toISOString(),
  };

  // Agar dev environment hai to extra debug info bhej
  if (process.env.NODE_ENV === "development") {
    body.error = err.message;
    body.stack = err.stack;
  }

  res.status(500).json(body);
};

export default errorHandler;
