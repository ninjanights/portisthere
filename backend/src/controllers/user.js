import db from "../database.js";
import { tempUser } from "../utils/tempUser.js";
import {
  generateAccessToken,
  generateRefreshToken,
  hashPassword,
} from "../utils/auth.js";
import { sendNodemailOtp } from "../utils/nodemailer.js";

// sign up
export const signupC = async (req, res) => {
  try {
    const { username, email, password } = req.body;
    if (!username || !email || !password)
      return res
        .status(400)
        .json({ success: false, message: "All fields required." });

    // check if already users
    const [existing] = await db.query(`SELECT id FROM users WHERE email = ?`, [
      email,
    ]);

    if (existing.length > 0) {
      return res
        .status(400)
        .json({ success: false, message: "This email is alraedy registered" });
    }

    // check in tempUser
    if (tempUser[email]) {
      const user = tempUser[email];
      if (user.otpExpires < Date.now()) {
        delete tempUser[email];
      } else {
        return res
          .status(400)
          .json({ message: "OTP already sent. Please verify your email." });
      }
    }

    const otp = Math.floor(100000 + Math.random() * 900000);

    const response = await sendNodemailOtp(otp, email);
    if (response?.success) {
      const otpExpires = Date.now() + 5 * 60 * 1000; // 5 min

      // temp store user
      tempUser[email] = {
        username,
        email,
        password,
        otp,
        otpExpires,
      };

      return res
        .status(200)
        .json({ success: true, message: "OTP sent successfully" });
    }
    return res.status(400).json({
      success: false,
      message: "Couldn't send the OTP",
      user: email,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error." });
  }
};

// verify otp
export const verifyOtpC = async (req, res) => {
  try {
    const { email, otp } = req.body;
    if (!email || !otp) {
      return res.status(400).json({
        success: false,
        message: "No Identity or OTP found.",
      });
    }

    const tempU = tempUser[email];

    if (!tempU || tempUser?.otpExpires < Date.now()) {
      return res.status(400).json({
        success: false,
        message: "No track of credentials or the otp has expired.",
      });
    }
    if (tempU.otp !== otp) {
      return res.status(400).json({ success: false, message: "Incorrect OTP" });
    }

    const hashedPass = await hashPassword(tempU.password);

    const refreshT = generateRefreshToken();

    const sql = `INSERT INTO users (username, email, password, refresh_token) VALUES (?,?,?,?)`;
    const values = [tempU?.username, tempU.email, hashedPass, refreshT];
    const [result] = await db.query(sql, values);

    // gen access token
    const accessT = generateAccessToken({
      id: result.insertId,
      email: tempU.email,
    });

    res.cookie("refreshToken", refreshT, {
      httpOnly: true,
      secure: true,
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    delete tempUser[email];

    return res.status(201).json({
      success: true,
      message: "User Registered successfully.",
      accessToken: accessT,
    });
  } catch (e) {
    console.log(e);
    return res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
};
