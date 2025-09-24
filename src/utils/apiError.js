export default class ApiError extends Error {
  /**
   * @param {number} statusCode HTTP status code (e.g. 400, 404, 500)
   * @param {string} message Human readable message
   * @param {string} [code] Optional machine-readable error code
   * @param {object} [details] Optional extra details (validation errors etc.)
   */
  constructor(
    statusCode = 500,
    message = "Internal Server Error",
    code = "INTERNAL_ERROR",
    details = null
  ) {
    super(message);
    this.name = this.constructor.name;
    this.statusCode = statusCode;
    this.code = code;
    if (details) this.details = details;
    Error.captureStackTrace(this, this.constructor);
  }
}
