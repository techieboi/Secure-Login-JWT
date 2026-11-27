require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const authRoutes = require("./routes/auth");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to read JSON data sent in the request body
app.use(express.json());

// Serve the files of the public folder (index.html and app.js)
app.use(express.static("public"));

// All authentication routes start with /api
app.use("/api", authRoutes);

// Connect to MongoDB first, then start the server
mongoose.connect(process.env.MONGO_URI)
  .then(function () {
    console.log("MongoDB connected");
    app.listen(PORT, function () {
      console.log("Server is running on http://localhost:" + PORT);
    });
  })
  .catch(function (error) {
    console.log("MongoDB connection error: " + error.message);
  });
