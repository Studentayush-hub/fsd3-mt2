const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const connectDB = require("./config/db");

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
connectDB();

// Event Routes
app.use("/api/events", require("./routes/event.routes"));

// Registration Routes
app.use("/api/registrations", require("./routes/registration.routes"));

// Home Route
app.get("/", (req, res) => {
  res.send("Campus Event Registration API Running");
});

// Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
