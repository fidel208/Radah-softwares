import express from "express";
import dotenv from "dotenv";
import cors from "cors";
dotenv.config();
import passport from "./config/passport.js";

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(passport.initialize());

import authRouter from "./routes/authRoutes.js";

app.get("/", (req, res) => {
  res.send("Backend development started");
});

app.use("/api/auth", authRouter);

app.use((err, req, res, next) => {
  console.error("Unhandled error:", err);

  if (err?.code === "ETIMEDOUT" || err?.code === "P1001") {
    return res.status(503).json({
      status: "error",
      message: "Database connection timed out. Please try again.",
    });
  }

  return res.status(err?.status || 500).json({
    status: "error",
    message: err?.message || "Internal server error.",
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, (error) => {
  if (error) {
    throw error;
  }
  console.log(`Server running on port ${PORT}`);
});
