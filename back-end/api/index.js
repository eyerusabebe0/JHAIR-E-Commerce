const express = require('express');
const cors = require('cors');
const connectDB = require('../src/config/db');
const productRoute = require('../src/routes/productRoute');
const authRoute = require('../src/routes/authRoute');
const adminRoute = require('../src/routes/adminRoute');

require('dotenv').config();

const app = express();
app.use(express.json());
app.use(cors());

// Connect to MongoDB
connectDB();

// Routes
app.use("/api/products", productRoute);
app.use("/api/auth", authRoute);
app.use("/api/admin", adminRoute);

// Health check endpoint
app.get("/", (req, res) => {
  res.json({ message: "API is running!" });
});

// Export for Vercel (no app.listen!)
module.exports = app;