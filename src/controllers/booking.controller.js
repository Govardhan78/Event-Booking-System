const Event = require("../models/event.model");

/**
 * BOOK EVENT (User)
 */
exports.bookEvent = async (req, res) => {
  try {
    const { eventId } = req.params;

    const event = await Event.findOneAndUpdate(
      {
        _id: eventId,
        availableSeats: { $gt: 0 }, // IMPORTANT CONDITION
      },
      {
        $inc: { availableSeats: -1 },
      },
      { new: true }
    );

    if (!event) {
      return res.status(400).json({
        message: "Event is full or does not exist",
      });
    }

    return res.status(200).json({
      message: "Event booked successfully",
      remainingSeats: event.availableSeats,
    });
  } catch (error) {
    return res.status(500).json({ message: "Server error" });
  }
};
