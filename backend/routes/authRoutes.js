import express from 'express';
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import bcrypt from "bcrypt";

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "30d" });
};

const router = express.Router();

// ── Register ─────────────────────────────────────────────
router.post('/register', async (req, res) => {
  const { username, email, password } = req.body;
  try {
    // Check all fields
    if (!username || !email || !password) {
      return res.status(400).json({ message: "Please fill all the fields" });
    }

    // Check if user exists
    const userExist = await User.findOne({ email });
    if (userExist) {
      return res.status(400).json({ message: "User already exists! Please login" });
    }

    // ✅ Pass plain password
    // User.js pre-save hook will hash it once automatically
    const newUser = await User.create({
      username,
      email,
      password,
    });

    const token = generateToken(newUser._id);

    res.status(201).json({
      success: true,
      message: "User registered successfully",
      token,
    });

  } catch (err) {
    console.log("Register Error:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// ── Login ─────────────────────────────────────────────────
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    console.log("=== LOGIN DEBUG ===");
    console.log("1. email received:", email);
    console.log("2. password received:", password);

    const userExist = await User.findOne({ email });
    
    console.log("3. user found:", userExist ? "YES" : "NO");
    
    if (!userExist) {
      return res.status(400).json({ message: "User does not exist! Please register" });
    }

    console.log("4. stored password hash:", userExist.password);
    console.log("5. password length:", userExist.password.length);

    const matched = await bcrypt.compare(password, userExist.password);
    
    console.log("6. password matched:", matched);

    if (!matched) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials"
      });
    }

    const token = generateToken(userExist._id);

    res.status(200).json({
      success: true,
      message: "Login successful",
      token,
    });

  } catch (err) {
    console.log("Login Error:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
});
router.get('/deleteall', async (req, res) => {
  await User.deleteMany({});
  res.json({ message: "All users deleted" });
});

export default router;