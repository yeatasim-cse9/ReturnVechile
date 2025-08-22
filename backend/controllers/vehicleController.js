const Vehicle = require("../models/Vehicle");
const User = require("../models/User");

// Create Vehicle (Driver Only)
const createVehicle = async (req, res) => {
  try {
    const {
      vehicleType,
      brand,
      model,
      year,
      plateNumber,
      color,
      seats,
      features,
      pricePerKm,
      location,
    } = req.body;

    // Check if user is driver
    if (req.user.role !== "Driver" && req.user.role !== "Admin") {
      return res.status(403).json({
        success: false,
        message: "Only drivers can create vehicles",
      });
    }

    // Check if plate number already exists
    const existingVehicle = await Vehicle.findOne({
      plateNumber: plateNumber.toUpperCase(),
    });
    if (existingVehicle) {
      return res.status(400).json({
        success: false,
        message: "Vehicle with this plate number already exists",
      });
    }

    const vehicle = new Vehicle({
      driver: req.user._id,
      vehicleType,
      brand,
      model,
      year,
      plateNumber: plateNumber.toUpperCase(),
      color,
      seats,
      features: features || [],
      pricePerKm,
      location,
    });

    await vehicle.save();
    await vehicle.populate("driver", "name email phone");

    res.status(201).json({
      success: true,
      message: "Vehicle created successfully",
      data: {
        vehicle,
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

// Get All Vehicles (Public)
const getAllVehicles = async (req, res) => {
  try {
    const { vehicleType, city, page = 1, limit = 10 } = req.query;

    const query = { isActive: true, availability: true };

    if (vehicleType) {
      query.vehicleType = vehicleType;
    }

    if (city) {
      query["location.city"] = new RegExp(city, "i");
    }

    const vehicles = await Vehicle.find(query)
      .populate("driver", "name email phone rating")
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Vehicle.countDocuments(query);

    res.json({
      success: true,
      data: {
        vehicles,
        currentPage: page,
        totalPages: Math.ceil(total / limit),
        totalVehicles: total,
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

// Get Vehicle by ID
const getVehicleById = async (req, res) => {
  try {
    const vehicle = await Vehicle.findById(req.params.id).populate(
      "driver",
      "name email phone driverDetails"
    );

    if (!vehicle) {
      return res.status(404).json({
        success: false,
        message: "Vehicle not found",
      });
    }

    res.json({
      success: true,
      data: {
        vehicle,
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

// Get Driver's Vehicles
const getDriverVehicles = async (req, res) => {
  try {
    const vehicles = await Vehicle.find({ driver: req.user._id }).sort({
      createdAt: -1,
    });

    res.json({
      success: true,
      data: {
        vehicles,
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

// Update Vehicle
const updateVehicle = async (req, res) => {
  try {
    const vehicle = await Vehicle.findById(req.params.id);

    if (!vehicle) {
      return res.status(404).json({
        success: false,
        message: "Vehicle not found",
      });
    }

    // Check if user owns the vehicle
    if (
      vehicle.driver.toString() !== req.user._id.toString() &&
      req.user.role !== "Admin"
    ) {
      return res.status(403).json({
        success: false,
        message: "Access denied",
      });
    }

    const updatedVehicle = await Vehicle.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate("driver", "name email phone");

    res.json({
      success: true,
      message: "Vehicle updated successfully",
      data: {
        vehicle: updatedVehicle,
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

// Delete Vehicle
const deleteVehicle = async (req, res) => {
  try {
    const vehicle = await Vehicle.findById(req.params.id);

    if (!vehicle) {
      return res.status(404).json({
        success: false,
        message: "Vehicle not found",
      });
    }

    // Check if user owns the vehicle
    if (
      vehicle.driver.toString() !== req.user._id.toString() &&
      req.user.role !== "Admin"
    ) {
      return res.status(403).json({
        success: false,
        message: "Access denied",
      });
    }

    await Vehicle.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: "Vehicle deleted successfully",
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
  createVehicle,
  getAllVehicles,
  getVehicleById,
  getDriverVehicles,
  updateVehicle,
  deleteVehicle,
};
