



// import nodemailer from "nodemailer";
// import dotenv from "dotenv";
// import path from "path";
// import { fileURLToPath } from "url";

// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);

// dotenv.config({
//   path: path.resolve(__dirname, "../.env"),
// });

// console.log("EMAIL_USER:", process.env.EMAIL_USER);
// console.log(
//   "EMAIL_PASS:",
//   process.env.EMAIL_PASS ? "Loaded ✅" : "Not Loaded ❌"
// );

// export const transporter = nodemailer.createTransport({
//   host: "smtp.gmail.com",
//   port: 465,
//   secure: true, // SSL
//   auth: {
//     user: process.env.EMAIL_USER,
//     pass: process.env.EMAIL_PASS,
//   },
// });

// transporter.verify((error) => {
//   if (error) {
//     console.log("❌ SMTP Error");
//     console.log(error);
//   } else {
//     console.log("✅ Gmail SMTP Connected Successfully");
//   }
// });



const nodemailer = require( "nodemailer");
const  dotenv= require( "dotenv");

dotenv.config();

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

transporter.verify((error, success) => {
  if (error) {
    console.error("SMTP Error:", error);
  } else {
    console.log("✅ Gmail SMTP Connected Successfully");
  }
});

module.exports= transporter;