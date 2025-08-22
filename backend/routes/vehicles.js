const express = require("express");
const router = express.Router();
const { verifyToken, isDriver } = require("../middleware/auth");
const {
  createVehicle,
  getAllVehicles,
  getVehicleById,
  getDriverVehicles,
  updateVehicle,
  deleteVehicle,
} = require("../controllers/vehicleController");

// @route   GET /api/vehicles
// @desc    Get all vehicles
// @access  Public
router.get("/", getAllVehicles);

// @route   GET /api/vehicles/:id
// @desc    Get vehicle by ID
// @access  Public
router.get("/:id", getVehicleById);

// @route   POST /api/vehicles
// @desc    Create vehicle
// @access  Private (Driver only)
router.post("/", verifyToken, isDriver, createVehicle);

// @route   GET /api/vehicles/driver/my-vehicles
// @desc    Get driver's vehicles
// @access  Private (Driver only)
router.get("/driver/my-vehicles", verifyToken, isDriver, getDriverVehicles);

// @route   PUT /api/vehicles/:id
// @desc    Update vehicle
// @access  Private (Owner/Admin only)
router.put("/:id", verifyToken, updateVehicle);

// @route   DELETE /api/vehicles/:id
// @desc    Delete vehicle
// @access  Private (Owner/Admin only)
router.delete("/:id", verifyToken, deleteVehicle);

module.exports = router;
