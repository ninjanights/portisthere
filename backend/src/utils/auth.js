import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import crypto from "crypto";
dotenv.config();

const SALT_ROUNDS = parseInt(process.env.SALT_ROUNDS, 10) || 10;
const ACCESS_EXPIRES = process.env.ACCESS_EXPIRES || "5m";
const ACCESS_TOKEN_SECRET = process.env.ACCESS_TOKEN_SECRET;

// hash password - bcrypt
export const hashPassword = async (pass) => {
  if (!pass) throw new Error("Password is required for hashing.");
  const salt = await bcrypt.genSalt(SALT_ROUNDS);
  return bcrypt.hash(pass, salt);
};

// compare password - bcrypt
export const comparePassword = async (pass, hashedPass) => {
  await bcrypt.compare(pass, hashedPass);
};

// generate access token
export const generateAccessToken = (payload) => {
  if (!payload) {
    throw new Error("No payload provided");
  }
  return jwt.sign(payload, ACCESS_TOKEN_SECRET, { expiresIn: ACCESS_EXPIRES });
};

// gen refresh token
export const generateRefreshToken = () => {
  return crypto.randomBytes(64).toString("hex");
};

// verify access token
export const verifyAccessToken = (token) => {
  if (!token) {
    throw new Error("No access token provided");
  }
  return jwt.verify(token, ACCESS_TOKEN_SECRET);
};
