// Simple wrapper to catch promise rejections in async route handlers
export default (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};
