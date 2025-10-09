const express = require("express");
const path = require("path");
const cookieParser = require("cookie-parser");
const bodyParser = require("body-parser");
const fileUpload = require("express-fileupload");
const cloudinary = require("cloudinary");
const connectDatabase = require("./config/database");
const cors = require("cors");

// Handle uncaught exceptions
process.on("uncaughtException", (err) => {
  console.error(`Error: ${err.message}`);
  console.error("Shutting down the server due to uncaught exception");
  process.exit(1);
});

// Load environment variables
require("dotenv").config({
  path: path.join(__dirname, "config", "config.env"),
});

// Debug env variables
console.log("Loaded Stripe key:", process.env.STRIPE_SECRET_KEY);
console.log("Loaded DB_URI:", process.env.DB_URI);

// Check required env variables
if (!process.env.DB_URI || !process.env.STRIPE_SECRET_KEY) {
  console.error("Critical environment variables missing! Exiting...");
  process.exit(1);
}

// Connect to MongoDB
connectDatabase();

// Configure Cloudinary
if (
  process.env.CLOUDINARY_NAME &&
  process.env.CLOUDINARY_API_KEY &&
  process.env.CLOUDINARY_API_SECRET
) {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
  });
}

const app = express();

// Middlewares
app.use(cors({ origin: ["http://localhost:3000"], credentials: true }));
app.use(express.json());
app.use(cookieParser());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(fileUpload());

// -----------------------
// API Routes
// -----------------------
app.use("/api/v1/products", require("./routes/productRoute"));
app.use("/api/v1/users", require("./routes/userRoutes"));
app.use("/api/v1/orders", require("./routes/orderRoute"));
app.use("/api/v1/payment", require("./routes/paymentRoute"));

// Stripe API key route
app.get("/api/v1/stripeApiKey", (req, res) => {
  res.status(200).json({ stripeApiKey: process.env.STRIPE_PUBLISHABLE_KEY });
});

// -----------------------
// Serve frontend in production
// -----------------------
if (process.env.NODE_ENV === "production") {
  const frontendBuildPath = path.join(__dirname, "../frontend/build");
  app.use(express.static(frontendBuildPath));

  // Only handle frontend routing for requests that **do not start with /api**
  app.get(/^\/(?!api).*/, (req, res) => {
    res.sendFile(path.join(frontendBuildPath, "index.html"));
  });
}

// Error Middleware
app.use(require("./middleware/error"));

// Start server
const PORT = process.env.PORT || 5000;
const server = app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

// Handle unhandled promise rejections
process.on("unhandledRejection", (err) => {
  console.error(`Error: ${err.message}`);
  console.error("Shutting down the server due to unhandled promise rejection");
  server.close(() => {
    process.exit(1);
  });
});
