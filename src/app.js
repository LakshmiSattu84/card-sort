const express = require("express");

const app = express();
const cardRoutes = require("./routes/cardRoutes");

// Middleware to parse JSON request bodies
app.use(express.json());

// Health check endpoint
app.get("/", (req, res) => {
    res.status(200).json({
        message: "Card Sort API is running"
    });
});

// Register card routes
app.use("/api/cards", cardRoutes);

module.exports = app;