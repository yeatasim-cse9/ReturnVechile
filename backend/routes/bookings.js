const express = require("express");
const router = express.Router();
const { verifyToken, isAdmin, isDriver } = require("../middleware/auth");
const {
  createBooking,
  getAllBookings,
  getUserBookings,
  getDriverBookings,
  getBookingById,
  updateBookingStatus,
  cancelBooking,
} = require("../controllers/bookingController");

// @route   POST /api/bookings
// @desc    Create booking
// @access  Private (Users)
router.post("/", verifyToken, createBooking);

// @route   GET /api/bookings
// @desc    Get all bookings
// @access  Private (Admin only)
router.get("/", verifyToken, isAdmin, getAllBookings);

// @route   GET /api/bookings/user/my-bookings
// @desc    Get user bookings
// @access  Private (Users)
router.get("/user/my-bookings", verifyToken, getUserBookings);

// @route   GET /api/bookings/driver/my-bookings
// @desc    Get driver bookings
// @access  Private (Drivers)
router.get("/driver/my-bookings", verifyToken, isDriver, getDriverBookings);

// @route   GET /api/bookings/:id
// @desc    Get booking by ID
// @access  Private (Owner/Driver/Admin)
router.get("/:id", verifyToken, getBookingById);

// @route   PUT /api/bookings/:id/status
// @desc    Update booking status
// @access  Private (Driver/Admin)
router.put("/:id/status", verifyToken, updateBookingStatus);

// @route   PUT /api/bookings/:id/cancel
// @desc    Cancel booking
// @access  Private (User only)
router.put("/:id/cancel", verifyToken, cancelBooking);

module.exports = router;
