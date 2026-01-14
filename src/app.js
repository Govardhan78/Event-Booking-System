const express = require("express");

const app = express();
const authMiddleware = require("./middleware/auth.middleware");
const roleMiddleware = require("./middleware/role.middleware");
const swaggerUI = require("swagger-ui-express");
const swaggerSpec = require("./docs/swagger");

// Middleware
app.use(express.json());

// Swagger Documentation
app.use("/api-docs", swaggerUI.serve, swaggerUI.setup(swaggerSpec));

// Routes
app.use("/api/auth", require("./routes/auth.routes"));
app.use("/api/events", require("./routes/event.routes"));
app.use("/api/bookings", require("./routes/booking.routes"));

app.get("/api/protected", authMiddleware, (req, res) => {
  res.status(200).json({
    message: "You are authorized",
    user: req.user,
  });
});
app.get(
  "/api/admin-only",
  authMiddleware,
  roleMiddleware(["admin"]),
  (req, res) => {
    res.json({ message: "Welcome Admin" });
  }
);
// Health check route
app.get("/", (req, res) => {
  res.status(200).json({ message: "Event Booking API running" });
});

module.exports = app;
