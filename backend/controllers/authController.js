import prisma from "../lib/prisma.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const generateToken = (clientId) => {
  if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET is not configured");
  }
  return jwt.sign({ clientId }, process.env.JWT_SECRET, { expiresIn: "1h" });
};

export const registerClient = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existingClient = await prisma.client.findUnique({ where: { email } });
    if (existingClient) {
      return res.status(400).json({
        status: "error",
        message: "Client with this email already exists.",
      });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newClient = await prisma.client.create({
      data: {
        name,
        email,
        password: hashedPassword,
      },
    });

    const token = generateToken(newClient.clientId);
    const { password: _, ...clientWithoutPassword } = newClient;

    return res.status(201).json({
      status: "success",
      message: "Account created successfully.",
      token,
      client: clientWithoutPassword,
    });
  } catch (error) {
    console.error("Registration error:", error);
    return res.status(500).json({
      status: "error",
      message: "Server error during registration.",
    });
  }
};

export const clientLogin = async (req, res) => {
  try {
    const client = req.client;
    const token = generateToken(client.clientId);
    const { password: _, ...clientWithoutPassword } = client;

    return res.status(200).json({
      status: "success",
      message: "Logged in successfully.",
      token,
      client: clientWithoutPassword,
    });
  } catch (error) {
    console.error("Login error:", error);
    return res.status(500).json({
      status: "error",
      message: "Server error during login.",
    });
  }
};

export const getCurrentClient = (req, res) => {
  const { password: _, ...clientWithoutPassword } = req.user;
  return res.status(200).json({
    status: "success",
    client: clientWithoutPassword,
  });
};

export const googleAuthCallback = (req, res) => {
  try {
    const client = req.user;
    const token = generateToken(client.clientId);
    const { password: _, ...clientWithoutPassword } = client;

    if (process.env.FRONTEND_URL) {
      return res.redirect(
        `${process.env.FRONTEND_URL}/auth/callback?token=${encodeURIComponent(token)}`,
      );
    }

    return res.status(200).json({
      status: "success",
      message: "Logged in with Google successfully.",
      token,
      client: clientWithoutPassword,
    });
  } catch (error) {
    console.error("Google OAuth error:", error);
    return res.status(500).json({
      status: "error",
      message: "Server error during Google authentication.",
    });
  }
};
