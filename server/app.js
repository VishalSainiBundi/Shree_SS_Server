const express = require("express");
const cors = require("cors");
const { config } = require("dotenv");
const mongoose = require("mongoose");
const path = require("path");

const UserRouter = require("./routes/userRoute");
const propertyRoute = require("./routes/propertyRoute");

const app = express();

const fileUpload = require("express-fileupload");

// MIDDLEWARE
app.use(fileUpload());

app.use(cors());

app.use(express.json());

config();

// STATIC FOLDER
app.use(express.static(path.join(__dirname, "public")));

// ROUTES
app.use("/user", UserRouter);

app.use("/property", propertyRoute);

// DATABASE
mongoose
  .connect("mongodb://localhost:27017/", {
    dbName: "RealEstate",
  })

  .then(() => {
    app.listen(5000, () =>
      console.log("server start")
    );
  })

  .catch((error) =>
    console.log(error)
  );