//////////////////////////////
// ENVIRONMENT CONFIG
//////////////////////////////

const dotenv = require("dotenv");
dotenv.config(); // Load .env variables BEFORE anything else

//////////////////////////////
// DEPENDENCIES
//////////////////////////////

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

//////////////////////////////
// DATABASE CONNECTION
//////////////////////////////

connectDB(); // Connect to MongoDB (dnocDB)

//////////////////////////////
// APP INITIALIZATION
//////////////////////////////

const app = express();

//////////////////////////////
// MIDDLEWARE
//////////////////////////////

app.use(cors()); // allow frontend-backend communication
app.use(express.json()); // allow JSON data in requests

//////////////////////////////
// TEST ROUTE
//////////////////////////////

app.get("/", (req, res) => {
  res.send("DNOC Backend Running Successfully");
});

// AUTH ROUTES
const authRoutes = require("./routes/authRoutes");
app.use("/api/auth", authRoutes);

//////////////////////////////
// SERVER START
//////////////////////////////

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});