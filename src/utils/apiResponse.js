export default class ApiResponse {
  /**
   * Standard success response
   * @param {boolean} success
   * @param {object|null} data
   * @param {string} message
   * @param {object|null} meta
   */
  constructor(success = true, data = null, message = "", meta = null) {
    this.success = success;
    this.message = message;
    if (data !== null) this.data = data;
    if (meta !== null) this.meta = meta;
    this.timestamp = new Date().toISOString();
  }

  // shortcut factory
  static success(data = null, message = "OK", meta = null) {
    return new ApiResponse(true, data, message, meta);
  }

  static created(data = null, message = "Created") {
    return new ApiResponse(true, data, message);
  }

  static noContent(message = "No Content") {
    return new ApiResponse(true, null, message);
  }
}
