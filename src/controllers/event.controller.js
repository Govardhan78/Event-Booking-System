const Event = require("../models/event.model");

/**
 * CREATE EVENT (Admin)
 */
exports.createEvent = async (req, res) => {
  try {
    const { name, date, capacity } = req.body;

    if (!name || !date || !capacity) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const event = await Event.create({
      name,
      date,
      capacity,
      availableSeats: capacity, // IMPORTANT
    });

    return res.status(201).json({
      message: "Event created successfully",
      event,
    });
  } catch (error) {
    return res.status(500).json({ message: "Server error" });
  }
};

/**
 * GET EVENTS (Public)
 * Filters: date range
 * Pagination
 */
exports.getEvents = async (req, res) => {
  try {
    const { start, end, page = 1, limit = 10 } = req.query;

    const filter = {};

    if (start || end) {
      filter.date = {};
      if (start) filter.date.$gte = new Date(start);
      if (end) filter.date.$lte = new Date(end);
    }

    const skip = (page - 1) * limit;

    const events = await Event.find(filter)
      .skip(skip)
      .limit(Number(limit))
      .sort({ date: 1 });

    const total = await Event.countDocuments(filter);

    return res.status(200).json({
      total,
      page: Number(page),
      limit: Number(limit),
      events,
    });
  } catch (error) {
    return res.status(500).json({ message: "Server error" });
  }
};

/**
 * GET EVENT BY ID (Public)
 */
exports.getEventById = async (req, res) => {
  try {
    const { id } = req.params;

    const event = await Event.findById(id);

    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }

    return res.status(200).json({
      event,
    });
  } catch (error) {
    return res.status(500).json({ message: "Server error" });
  }
};

/**
 * UPDATE EVENT (Admin)
 */
exports.updateEvent = async (req, res) => {
  try {
    const { id } = req.params;

    const event = await Event.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }

    return res.status(200).json({
      message: "Event updated successfully",
      event,
    });
  } catch (error) {
    return res.status(500).json({ message: "Server error" });
  }
};

/**
 * DELETE EVENT (Admin)
 */
exports.deleteEvent = async (req, res) => {
  try {
    const { id } = req.params;

    const event = await Event.findByIdAndDelete(id);

    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }

    return res.status(200).json({
      message: "Event deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({ message: "Server error" });
  }
};
