const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    driver: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    vehicle: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Vehicle",
      required: true,
    },
    tripDetails: {
      from: {
        city: {
          type: String,
          required: [true, "Departure city is required"],
          trim: true,
        },
        address: String,
        coordinates: {
          latitude: Number,
          longitude: Number,
        },
      },
      to: {
        city: {
          type: String,
          required: [true, "Destination city is required"],
          trim: true,
        },
        address: String,
        coordinates: {
          latitude: Number,
          longitude: Number,
        },
      },
      distance: {
        type: Number,
        required: true,
        min: 0,
      },
      estimatedDuration: String, // "2h 30m"
      journeyDate: {
        type: Date,
        required: [true, "Journey date is required"],
      },
      returnDate: {
        type: Date,
      },
    },
    passengers: {
      type: Number,
      required: [true, "Number of passengers is required"],
      min: 1,
    },
    pricing: {
      basePrice: {
        type: Number,
        required: true,
        min: 0,
      },
      totalPrice: {
        type: Number,
        required: true,
        min: 0,
      },
      currency: {
        type: String,
        default: "BDT",
      },
    },
    status: {
      type: String,
      enum: ["Pending", "Confirmed", "In Progress", "Completed", "Cancelled"],
      default: "Pending",
    },
    paymentStatus: {
      type: String,
      enum: ["Pending", "Partial", "Paid", "Refunded"],
      default: "Pending",
    },
    paymentDetails: {
      method: String, // 'SSLCOMMERZ', 'Cash', etc.
      transactionId: String,
      paidAmount: {
        type: Number,
        default: 0,
      },
    },
    specialRequests: {
      type: String,
      trim: true,
    },
    rating: {
      userRating: {
        type: Number,
        min: 1,
        max: 5,
      },
      driverRating: {
        type: Number,
        min: 1,
        max: 5,
      },
      userReview: String,
      driverReview: String,
    },
    timeline: {
      bookedAt: {
        type: Date,
        default: Date.now,
      },
      confirmedAt: Date,
      startedAt: Date,
      completedAt: Date,
      cancelledAt: Date,
    },
  },
  {
    timestamps: true,
  }
);

// Index for efficient queries
bookingSchema.index({ user: 1, status: 1 });
bookingSchema.index({ driver: 1, status: 1 });
bookingSchema.index({ "tripDetails.journeyDate": 1, status: 1 });

module.exports = mongoose.model("Booking", bookingSchema);
