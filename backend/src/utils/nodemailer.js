import dotenv from "dotenv";
dotenv.config();

import nodemailer from "nodemailer";
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_PASS,
  },
});

export const sendNodemailOtp = async (otp, email) => {
  try {
    if (!otp || !email) return;
    const res = await transporter.sendMail({
      from: process.env.GMAIL_USER,
      to: email,
      subject: `OTP from "PORT is There."`,
      text: `Your OTP is ${otp}, will expire in 5 minutes.`,
    });
    
   if (res.accepted && res.accepted.length > 0) {
    return { success: true, message: "Email sent successfully", info: res };
  } else {
    return { success: false, message: "Email not accepted", info: res };
  }

  } catch (e) {
    console.log("Nodemail error when sending OTP", e.message);
  }
};
