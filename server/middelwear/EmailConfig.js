// import nodemailer from "nodemailer";
// import dotenv from "dotenv";
// import path from "path";
// import { fileURLToPath } from "url";

// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);

// // .env server folder में है
// dotenv.config({
//   path: path.resolve(__dirname, "../.env"),
// });

// console.log("EMAIL_USER:", process.env.EMAIL_USER);
// console.log("EMAIL_PASS:", process.env.EMAIL_PASS ? "Loaded ✅" : "Not Loaded ❌");

// export const  transporter = nodemailer.createTransport({
//   service: "gmail",
//   auth: {
//     user: process.env.EMAIL_USER,
//     pass: process.env.EMAIL_PASS,
//   },
// });

// transporter.verify((error, success) => {
//   if (error) {
//     console.log("Transport Error:", error);
//   } else {
//     console.log("Server Ready");
//   }
// });

// // async function sendMail() {
// //   try {
// //     const info = await transporter.sendMail({
// //       from: `"Shree SS Real Estate" <${process.env.EMAIL_USER}>`,
// //       to: "vishusaini51368@gmail.com",
// //       subject: "Test Email",
// //       text: "Hello World",
// //       html: "<h2>Hello World</h2>",
// //     });

// //     console.log("✅ Email Sent Successfully");
// //     console.log(info.response);
// //   } catch (err) {
// //     console.error(err);
// //   }
// // }

// // sendMail();



import nodemailer from "nodemailer";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({
  path: path.resolve(__dirname, "../.env"),
});

console.log("EMAIL_USER:", process.env.EMAIL_USER);
console.log(
  "EMAIL_PASS:",
  process.env.EMAIL_PASS ? "Loaded ✅" : "Not Loaded ❌"
);

export const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true, // SSL
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

transporter.verify((error) => {
  if (error) {
    console.log("❌ SMTP Error");
    console.log(error);
  } else {
    console.log("✅ Gmail SMTP Connected Successfully");
  }
});