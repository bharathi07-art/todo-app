import express from "express";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import bcrypt from "bcrypt";

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "30d" });
};

const router = express.Router();

// ── Register ─────────────────────────────────────────────
router.post("/register", async (req, res, next) => {
  const { username, email, password } = req.body;
  try {
    if (!username || !email || !password) {
      return res.status(400).json({ message: "Please fill all the fields" });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ message: "Please enter a valid email address" });
    }

    if (password.length < 8) {
      return res.status(400).json({ message: "Password must be at least 8 characters long" });
    }

    const userExist = await User.findOne({ email });
    if (userExist) {
      return res.status(409).json({ message: "User already exists! Please login" });
    }

    const usernameExist = await User.findOne({ username: username.trim() });
    if (usernameExist) {
      return res.status(409).json({ message: "Username already taken. Please choose another one." });
    }

    const newUser = await User.create({
      username: username.trim(),
      email: email.trim().toLowerCase(),
      password,
    });

    const token = generateToken(newUser._id);

    res.status(201).json({
      success: true,
      message: "User registered successfully",
      token,
      user: {
        _id: newUser._id,
        username: newUser.username,
        email: newUser.email,
      },
    });
  } catch (err) {
    next(err);
  }
});

// ── Login ─────────────────────────────────────────────────
router.post("/login", async (req, res, next) => {
  const { email, password } = req.body;
  try {
    if (!email || !password) {
      return res.status(400).json({ message: "Please provide email and password" });
    }

    const userExist = await User.findOne({ email: email.trim().toLowerCase() }).select("+password");
    if (!userExist) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const matched = await bcrypt.compare(password, userExist.password);
    if (!matched) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    const token = generateToken(userExist._id);

    res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      user: {
        _id: userExist._id,
        username: userExist.username,
        email: userExist.email,
      },
    });
  } catch (err) {
    next(err);
  }
});

export default router;
