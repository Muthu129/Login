const express = require("express");
const cors = require("cors");
const userRoutes = require("../client/src/route/userRoutes")

const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.use("/user", userRoutes);

// Start server
app.listen(5000, () => console.log("Server running on http://localhost:5000"));
