const rateLimit = require("express-rate-limit");

exports.authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10, // 10 requests per IP
  message: {
    message: "Too many attempts. Please try again later.",
  },
});

exports.bookingLimiter = rateLimit({
  windowMs: 1 * 60 * 1000, // 1 minute
  max: 5, // 5 bookings per minute
  message: {
    message: "Too many booking attempts. Slow down.",
  },
});
