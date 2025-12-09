import express from "express";
dotenv.config();
import cors from "cors";
import dotenv from "dotenv";

import userRouter from "./routes/user.js";

const PORT = process.env.PORT || 8000;

const app = express();
app.use(
  cors({
    origin: process.env.ORIGIN_URL,
    credentials: true,
  })
);
app.use(express.json());

// routes
app.use("/api/auth", userRouter);

app.listen(PORT, () => {
  console.log(`Server is live at ${PORT}`);
});
