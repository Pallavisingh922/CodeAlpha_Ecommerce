const express = require("express");
const cors = require("cors");
require("dotenv").config();
const connectDB = require("./config/db");
const userRoutes = require("./routes/userRoutes");
const protect = require("./middleware/authMiddleware");
const productRoutes = require("./routes/productRoutes");


const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());
app.use("/api/products", productRoutes);

// Routes
app.use("/api/users", userRoutes);
app.use("/api/products", productRoutes);
// Test Route
app.get("/", (req, res) => {
    res.send("🚀 CodeAlpha E-Commerce Backend is Running...");
});

//protected route
app.get("/api/profile", protect, (req, res) => {
    res.json({
        message: "Welcome to your profile!",
        user: req.user
    });
});

// Port
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});