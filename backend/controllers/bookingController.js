const Booking = require("../models/Booking");
const Vehicle = require("../models/Vehicle");
const User = require("../models/User");

// Create Booking
const createBooking = async (req, res) => {
  try {
    const { vehicleId, tripDetails, passengers, specialRequests } = req.body;

    // Check if vehicle exists and is available
    const vehicle = await Vehicle.findById(vehicleId).populate("driver");
    if (!vehicle) {
      return res.status(404).json({
        success: false,
        message: "Vehicle not found",
      });
    }

    if (!vehicle.availability) {
      return res.status(400).json({
        success: false,
        message: "Vehicle is not available",
      });
    }

    // Check if user is trying to book their own vehicle
    if (vehicle.driver._id.toString() === req.user._id.toString()) {
      return res.status(400).json({
        success: false,
        message: "You cannot book your own vehicle",
      });
    }

    // Calculate pricing
    const basePrice = vehicle.pricePerKm * tripDetails.distance;
    const totalPrice = basePrice;

    // Create booking
    const booking = new Booking({
      user: req.user._id,
      driver: vehicle.driver._id,
      vehicle: vehicleId,
      tripDetails,
      passengers,
      pricing: {
        basePrice,
        totalPrice,
      },
      specialRequests: specialRequests || "",
    });

    await booking.save();

    // Populate booking details
    await booking.populate([
      { path: "user", select: "name email phone" },
      { path: "driver", select: "name email phone" },
      { path: "vehicle", select: "vehicleType brand model plateNumber" },
    ]);

    res.status(201).json({
      success: true,
      message: "Booking created successfully",
      data: {
        booking,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};

// Get All Bookings (Admin only)
const getAllBookings = async (req, res) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;

    const query = {};
    if (status) {
      query.status = status;
    }

    const bookings = await Booking.find(query)
      .populate("user", "name email phone")
      .populate("driver", "name email phone")
      .populate("vehicle", "vehicleType brand model plateNumber")
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Booking.countDocuments(query);

    res.json({
      success: true,
      data: {
        bookings,
        currentPage: page,
        totalPages: Math.ceil(total / limit),
        totalBookings: total,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};

// Get User Bookings
const getUserBookings = async (req, res) => {
  try {
    const { status } = req.query;
    const query = { user: req.user._id };

    if (status) {
      query.status = status;
    }

    const bookings = await Booking.find(query)
      .populate("driver", "name email phone")
      .populate("vehicle", "vehicleType brand model plateNumber")
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      data: {
        bookings,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};

// Get Driver Bookings
const getDriverBookings = async (req, res) => {
  try {
    const { status } = req.query;
    const query = { driver: req.user._id };

    if (status) {
      query.status = status;
    }

    const bookings = await Booking.find(query)
      .populate("user", "name email phone")
      .populate("vehicle", "vehicleType brand model plateNumber")
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      data: {
        bookings,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};

// Get Booking by ID
const getBookingById = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate("user", "name email phone")
      .populate("driver", "name email phone")
      .populate("vehicle");

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found",
      });
    }

    // Check if user has access to this booking
    if (
      booking.user._id.toString() !== req.user._id.toString() &&
      booking.driver._id.toString() !== req.user._id.toString() &&
      req.user.role !== "Admin"
    ) {
      return res.status(403).json({
        success: false,
        message: "Access denied",
      });
    }

    res.json({
      success: true,
      data: {
        booking,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};

// Update Booking Status
const updateBookingStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found",
      });
    }

    // Check if user has permission to update this booking
    if (
      booking.driver.toString() !== req.user._id.toString() &&
      req.user.role !== "Admin"
    ) {
      return res.status(403).json({
        success: false,
        message: "Access denied",
      });
    }

    // Update status and timeline
    booking.status = status;

    if (status === "Confirmed") {
      booking.timeline.confirmedAt = new Date();
    } else if (status === "In Progress") {
      booking.timeline.startedAt = new Date();
    } else if (status === "Completed") {
      booking.timeline.completedAt = new Date();
    } else if (status === "Cancelled") {
      booking.timeline.cancelledAt = new Date();
    }

    await booking.save();

    const updatedBooking = await Booking.findById(req.params.id)
      .populate("user", "name email phone")
      .populate("driver", "name email phone")
      .populate("vehicle", "vehicleType brand model plateNumber");

    res.json({
      success: true,
      message: "Booking status updated successfully",
      data: {
        booking: updatedBooking,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};

// Cancel Booking (User only)
const cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found",
      });
    }

    // Check if user owns this booking
    if (booking.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "Access denied",
      });
    }

    // Check if booking can be cancelled
    if (["Completed", "Cancelled"].includes(booking.status)) {
      return res.status(400).json({
        success: false,
        message: "Cannot cancel this booking",
      });
    }

    booking.status = "Cancelled";
    booking.timeline.cancelledAt = new Date();
    await booking.save();

    res.json({
      success: true,
      message: "Booking cancelled successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};

module.exports = {
  createBooking,
  getAllBookings,
  getUserBookings,
  getDriverBookings,
  getBookingById,
  updateBookingStatus,
  cancelBooking,
};
