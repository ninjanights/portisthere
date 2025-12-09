import express from "express";
import { registerUserC } from "../controllers/user.js";
const router = express.Router();

// register a new user.
router.post("/register", registerUserC)

export default router