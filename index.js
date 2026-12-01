
const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// Serve frontend files from the public folder
app.use(express.static(path.join(__dirname, "public")));

// Application health check
app.get("/health", (req, res) => {
    res.json({
        status: "online",
        application: "DevOps Cloud Dashboard",
        message: "Application is running successfully 🚀"
    });
});

// Start server
app.listen(PORT, "0.0.0.0", () => {
    console.log(`🚀 Application running on port ${PORT}`);
});
s