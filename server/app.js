const express = require("express");
const cors = require("cors");
const { config } = require("dotenv");
const path = require("path");
const fileUpload = require("express-fileupload");

config(); // Load .env

const connectDB = require("./connectDB");
const UserRouter = require("./routes/userRoute");
const propertyRoute = require("./routes/propertyRoute");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(fileUpload());

app.use(
  cors({
    origin: [
      "http://localhost:3000",
      "https://client-khaki-two-99.vercel.app",
    ],
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static Folder
app.use(express.static(path.join(__dirname, "public")));

// Routes
app.use("/user", UserRouter);
app.use("/property", propertyRoute);

// Test Route
app.get("/", (req, res) => {
  res.send("Backend is running successfully 🚀");
});

// Database & Server
connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Database Connection Error:", err);
  });