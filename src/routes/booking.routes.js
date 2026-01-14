const express = require("express");
const router = express.Router();

const bookingController = require("../controllers/booking.controller");
const authMiddleware = require("../middleware/auth.middleware");
const { bookingLimiter } = require("../middleware/rateLimit.middleware");

// User must be logged in
/**
 * @swagger
 * /api/bookings/{eventId}:
 *   post:
 *     summary: Book an event
 *     tags: [Bookings]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: eventId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Event booked successfully
 *       400:
 *         description: Event is full or does not exist
 */
router.post(
  "/:eventId",
  authMiddleware,
  bookingLimiter,
  bookingController.bookEvent
);

module.exports = router;
