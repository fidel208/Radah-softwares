import { Router } from "express";
import passport from "../config/passport.js";
import {
  registerClient,
  clientLogin,
  getCurrentClient,
  googleAuthCallback,
} from "../controllers/authController.js";
import {
  validateRegister,
  validateLogin,
} from "../middleware/authValidator.js";

const authRouter = Router();

const requireJwtAuth = (req, res, next) => {
  passport.authenticate("jwt", { session: false }, (err, client) => {
    if (err) return next(err);
    if (!client) {
      return res.status(401).json({
        status: "error",
        message: "Unauthorized.",
      });
    }
    req.user = client;
    return next();
  })(req, res, next);
};

authRouter.post("/register", validateRegister, registerClient);

authRouter.post("/login", validateLogin, (req, res, next) => {
  passport.authenticate("local", { session: false }, (err, client, info) => {
    if (err) return next(err);
    if (!client) {
      return res.status(401).json({
        status: "error",
        message: info?.message || "Invalid credentials.",
      });
    }
    req.client = client;
    return clientLogin(req, res);
  })(req, res, next);
});

authRouter.get("/me", requireJwtAuth, getCurrentClient);

const isGoogleConfigured = () =>
  Boolean(
    process.env.GOOGLE_CLIENT_ID &&
      process.env.GOOGLE_CLIENT_SECRET &&
      process.env.GOOGLE_CALLBACK_URL,
  );

authRouter.get("/google", (req, res, next) => {
  if (!isGoogleConfigured()) {
    return res.status(503).json({
      status: "error",
      message: "Google OAuth is not configured on the server.",
    });
  }
  return passport.authenticate("google", {
    scope: ["profile", "email"],
    session: false,
  })(req, res, next);
});

authRouter.get("/google/callback", (req, res, next) => {
  if (!isGoogleConfigured()) {
    return res.status(503).json({
      status: "error",
      message: "Google OAuth is not configured on the server.",
    });
  }
  passport.authenticate("google", { session: false }, (err, client, info) => {
    if (err || !client) {
      const message =
        info?.message || err?.message || "Google authentication failed.";
      if (process.env.FRONTEND_URL) {
        return res.redirect(
          `${process.env.FRONTEND_URL}/auth/callback?error=${encodeURIComponent(message)}`,
        );
      }
      return res.status(401).json({
        status: "error",
        message,
      });
    }
    req.user = client;
    return googleAuthCallback(req, res);
  })(req, res, next);
});

export default authRouter;
