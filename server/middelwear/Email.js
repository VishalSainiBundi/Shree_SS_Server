const dotenv = require("dotenv");
const { transporter } = require("./EmailConfig");

dotenv.config();

const sendVerification = async (email, verifyCode) => {
  try {
    const response = await transporter.sendMail({
      from: `"Shree SS Real Estate" <${process.env.EMAIL_USER}>`,
      sender: process.env.EMAIL_USER,
      replyTo: process.env.EMAIL_USER,

      to: email,

      subject: "Verify Your Email Address - Shree SS Real Estate",

      text: `
Welcome to Shree SS Real Estate!

Your verification code is:

${verifyCode}

This code is valid for 10 minutes.

If you didn't request this email, please ignore it.

Regards,
Shree SS Real Estate Team
      `,

      // headers: {
      //   "X-Mailer": "Shree SS Real Estate",
      //   "X-Priority": "3",
      //   "Precedence": "bulk",
      // },

      html: `
<!DOCTYPE html>
<html lang="en">

<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Email Verification</title>
</head>

<body style="margin:0;padding:0;background:#f4f6f9;font-family:Arial,Helvetica,sans-serif;">

<table width="100%" cellpadding="0" cellspacing="0" style="background:#f4f6f9;padding:40px 0;">
<tr>
<td align="center">

<table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 5px 20px rgba(0,0,0,.08);">

<tr>
<td align="center" style="background:#2563eb;padding:30px;">
<h1 style="margin:0;color:#fff;">
Shree SS Real Estate
</h1>
<p style="margin:8px 0 0;color:#dbeafe;">
Find Your Dream Property
</p>
</td>
</tr>

<tr>
<td style="padding:40px;">

<h2 style="margin-top:0;color:#111827;">
Verify Your Email Address
</h2>

<p style="font-size:16px;color:#4b5563;line-height:1.8;">
Thank you for registering with
<strong>Shree SS Real Estate.</strong>

Please enter the verification code below to activate your account.
</p>

<div style="text-align:center;margin:35px 0;">

<div style="
display:inline-block;
padding:18px 35px;
background:#eff6ff;
border:2px dashed #2563eb;
border-radius:12px;
font-size:34px;
font-weight:bold;
color:#2563eb;
letter-spacing:8px;
">
${verifyCode}
</div>

</div>

<p style="font-size:15px;color:#dc2626;font-weight:bold;">
⏰ This code will expire in 10 minutes.
</p>

<p style="font-size:15px;color:#6b7280;line-height:1.8;">
If you did not create an account, you can safely ignore this email.
No further action is required.
</p>

<hr style="margin:35px 0;border:none;border-top:1px solid #e5e7eb;">

<p style="font-size:14px;color:#6b7280;">
Need help?
<br><br>
Reply to this email and our support team will assist you.
</p>

</td>
</tr>

<tr>
<td align="center" style="background:#f9fafb;padding:25px;">

<p style="margin:0;font-size:14px;color:#6b7280;">
Regards,
</p>

<h3 style="margin:8px 0;color:#111827;">
Shree SS Real Estate Team
</h3>

<p style="margin:10px 0 0;font-size:12px;color:#9ca3af;">
© ${new Date().getFullYear()} Shree SS Real Estate.
All Rights Reserved.
</p>

</td>
</tr>

</table>

</td>
</tr>
</table>

</body>
</html>
`,
    });

    console.log("\n========== EMAIL SENT ==========");
    console.log("Message ID :", response.messageId);
    console.log("Response   :", response.response);
    console.log("Accepted   :", response.accepted);
    console.log("Rejected   :", response.rejected);
    console.log("================================\n");

    return {
      success: true,
      messageId: response.messageId,
      response: response.response,
      accepted: response.accepted,
      rejected: response.rejected,
    };
  } catch (error) {
    console.error("\n========== EMAIL ERROR ==========");
    console.error("Name    :", error.name);
    console.error("Code    :", error.code);
    console.error("Message :", error.message);

    if (error.response) {
      console.error("Response:", error.response);
    }

    console.error("=================================\n");

    return {
      success: false,
      error: error.message,
    };
  }
};


const sendEmail = async ({ to, subject, text, html }) => {
  try {
    const response = await transporter.sendMail({
      from: `"Shree SS Real Estate" <${process.env.EMAIL_USER}>`,
      sender: process.env.EMAIL_USER,
      replyTo: process.env.EMAIL_USER,

      to,
      subject,
      text,
      html,

      headers: {
        "X-Mailer": "Shree SS Real Estate",
      },
    });

  
    return {
      success: true,
      response,
    };
  } catch (error) {
    console.log("❌ Email Error:", error.message);

    return {
      success: false,
      error: error.message,
    };
  }
};


const sendWelcomeEmail = async (email, name) => {
  return sendEmail({
    to: email,

    subject: "🎉 Welcome to Shree SS Real Estate",

    text: `
Hello ${name},

Congratulations!

Your email has been verified successfully.

Welcome to Shree SS Real Estate.

You can now login and start exploring properties.

Thank you for joining us.

Regards,
Shree SS Real Estate Team
`,

    html: `
<!DOCTYPE html>
<html>

<body style="background:#f4f6f9;font-family:Arial;padding:30px;">

<div style="max-width:650px;margin:auto;background:white;border-radius:12px;overflow:hidden;">

<div style="background:#16a34a;padding:30px;text-align:center;color:white;">

<h1>🎉 Welcome!</h1>

<p>Shree SS Real Estate</p>

</div>

<div style="padding:40px;">

<h2>Hello ${name}, 👋</h2>

<p>
Your email has been successfully verified.
</p>

<p>
Thank you for becoming a member of
<b>Shree SS Real Estate.</b>
</p>

<p>
Now you can:
</p>

<ul style="line-height:2;">
<li>🏠 Browse Properties</li>
<li>❤️ Save Favorites</li>
<li>📞 Contact Property Owners</li>
<li>📅 Schedule Visits</li>
<li>💼 Manage Your Profile</li>
</ul>

<p>
We're excited to have you with us.
</p>

<p>
Regards,<br>
<b>Shree SS Real Estate Team</b>
</p>

</div>

<div style="background:#f8fafc;padding:20px;text-align:center;font-size:13px;color:#777;">
© ${new Date().getFullYear()} Shree SS Real Estate
</div>

</div>

</body>

</html>
`,
  });
};

const sendVisitBookedEmail = async (
  email,
  name,
  propertyName,
  visitDate,
  agentName,
  bookingId,
  agent_email,
  owner_email
) => {

  return sendEmail({

    to: [
      email,
      "webdevelopervishalsaini@gmail.com",
      agent_email,
      owner_email
    ],

    subject: "🏡 Property Visit Confirmation | Shree SS Real Estate",

    text: `
Dear ${name},

Thank you for choosing Shree SS Real Estate.

Your property visit has been successfully scheduled.

Visit Details:

Booking Reference: ${bookingId}

Property Name: ${propertyName}

Scheduled Date & Time: ${visitDate}

Property Consultant: ${agentName}

Our representative will contact you before the scheduled visit.

We look forward to helping you find your perfect property.

Regards,
Shree SS Real Estate Team
`,

    html: `
<h2>Hello ${name},</h2>

<p>
Thank you for your interest in Shree SS Real Estate.
</p>

<p>
Your property visit has been 
<b>successfully scheduled.</b>
</p>


<div style="
background:#f8fafc;
padding:20px;
border-left:5px solid #2563eb;
">

<p>
<strong>Booking Reference</strong><br>
${bookingId}
</p>


<p>
<strong>🏠 Property Name</strong><br>
${propertyName}
</p>


<p>
<strong>📅 Visit Schedule</strong><br>
${visitDate}
</p>


<p>
<strong>👨‍💼 Property Consultant</strong><br>
${agentName}
</p>


</div>


<p>
Our property consultant will contact you shortly.
</p>


<p>
Regards,<br>
<b>Shree SS Real Estate Team</b>
</p>

`

  });

};

module.exports = {
  sendVerification,
  sendWelcomeEmail,
  sendVisitBookedEmail
};
