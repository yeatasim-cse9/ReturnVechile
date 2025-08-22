const mongoose = require("mongoose");

const vehicleSchema = new mongoose.Schema(
  {
    driver: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    vehicleType: {
      type: String,
      enum: ["Car", "Ambulance", "Truck"],
      required: [true, "Vehicle type is required"],
    },
    brand: {
      type: String,
      required: [true, "Vehicle brand is required"],
      trim: true,
    },
    model: {
      type: String,
      required: [true, "Vehicle model is required"],
      trim: true,
    },
    year: {
      type: Number,
      required: [true, "Manufacturing year is required"],
      min: 1990,
      max: new Date().getFullYear() + 1,
    },
    plateNumber: {
      type: String,
      required: [true, "Plate number is required"],
      unique: true,
      uppercase: true,
      trim: true,
    },
    color: {
      type: String,
      required: [true, "Vehicle color is required"],
      trim: true,
    },
    seats: {
      type: Number,
      required: [true, "Number of seats is required"],
      min: 1,
      max: 50,
    },
    features: [
      {
        type: String,
        trim: true,
      },
    ],
    images: [
      {
        type: String,
      },
    ],
    pricePerKm: {
      type: Number,
      required: [true, "Price per km is required"],
      min: 0,
    },
    availability: {
      type: Boolean,
      default: true,
    },
    location: {
      city: {
        type: String,
        required: [true, "City is required"],
        trim: true,
      },
      coordinates: {
        latitude: Number,
        longitude: Number,
      },
    },
    documents: {
      registration: String,
      insurance: String,
      fitness: String,
    },
    rating: {
      average: {
        type: Number,
        default: 0,
        min: 0,
        max: 5,
      },
      count: {
        type: Number,
        default: 0,
      },
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

// Index for location-based searches
vehicleSchema.index({ "location.city": 1, vehicleType: 1, availability: 1 });

module.exports = mongoose.model("Vehicle", vehicleSchema);
