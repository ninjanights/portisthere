import express from "express";
import { signupC, verifyOtpC } from "../controllers/user.js";
const router = express.Router();

// register a new user.
router.post("/signup", signupC);

// verify otp.
router.post("/verifyotp", verifyOtpC);

export default router;
