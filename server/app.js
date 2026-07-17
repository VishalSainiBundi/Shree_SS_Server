// // const express = require("express");
// // const cors = require("cors");
// // const { config } = require("dotenv");
// // const mongoose = require("mongoose");
// // const path = require("path");

// // const UserRouter = require("./routes/userRoute");
// // const propertyRoute = require("./routes/propertyRoute");

// // const PORT = process.env.PORT || 5000;

// // const app = express();

// // const fileUpload = require("express-fileupload");
// // const  connectDB = require("./connectDB");

// // // MIDDLEWARE
// // app.use(fileUpload());

// // app.use(cors());

// // app.use(express.json());

// // config();

// // // STATIC FOLDER
// // app.use(express.static(path.join(__dirname, "public")));

// // // ROUTES
// // app.use("/user", UserRouter);

// // app.use("/property", propertyRoute);

// // // DATABASE
// // // mongoose
// // //   .connect("mongodb://localhost:27017/", {
// // //     dbName: "RealEstate",
// // //   })

// // connectDB()

// //   .then(() => {
// //     app.listen(PORT, () =>
// //       console.log("server start")
// //     );
// //   })

// //   .catch((error) =>
// //     console.log(error)
// //   );


// const express = require("express");
// const cors = require("cors");
// const { config } = require("dotenv");

// config(); // Load .env first

// const path = require("path");
// const fileUpload = require("express-fileupload");

// const connectDB = require("./connectDB");
// const UserRouter = require("./routes/userRoute");
// const propertyRoute = require("./routes/propertyRoute");

// const app = express();

// const PORT = process.env.PORT || 5000;

// app.use(fileUpload());
// // app.use(cors());

// app.use(cors({
//   origin: "https://client-khaki-two-99.vercel.app",
//   origin: "http://localhost:3000",
//   credentials: true,
// }));

// app.use(express.json());

// app.use(express.static(path.join(__dirname, "public")));

// app.use("/user", UserRouter);
// app.use("/property", propertyRoute);

// connectDB()
//   .then(() => {
//     app.listen(PORT, () => {
//       console.log(`Server running on port ${PORT}`);
//     });
//   })
//   .catch((err) => {
//     console.error(err);
//   });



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
      "https://shree-ss-client.vercel.app",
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