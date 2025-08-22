const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(
      "mongodb+srv://returnvehicle-admin:6trl7mpjfW6oA95d@returnvehicle.tidp4hz.mongodb.net/?retryWrites=true&w=majority&appName=ReturnVehicle",
      {
        useNewUrlParser: true,
        useUnifiedTopology: true,
      }
    );

    console.log("MongoDB connected successfully");
  } catch (error) {
    console.error("MongoDB connection error:", error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
