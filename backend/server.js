const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const documentRoutes = require("./routes/documentRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// Main route
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Welcome to SyncDoc API",
        status: "Server running successfully"
    });
});

// Document API routes
app.use("/api/documents", documentRoutes);

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`SyncDoc server running on port ${PORT}`);
    });
};

startServer();