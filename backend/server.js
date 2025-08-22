const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

require("dotenv").config();

const app = express();

// Connect Database
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.get("/", (req, res) => {
  res.json({ message: "ReturnVehicle API is running..." });
});

app.get("/api/test", (req, res) => {
  res.json({ message: "Backend API is working perfectly!" });
});

// Auth Routes
app.use("/api/auth", require("./routes/auth"));

// Vehicle Routes
app.use("/api/vehicles", require("./routes/vehicles"));

// Booking Routes
app.use("/api/bookings", require("./routes/bookings"));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server started on port ${PORT}`);
  console.log(`🌐 Backend URL: http://localhost:${PORT}`);
});
