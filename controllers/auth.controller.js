import User from "../models/usermodel.js";
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken' 

export const register =  async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
      name,
      email,
      password: hashedPassword
    });

    await user.save();
    res.json("User registered successfully");
    console.log('user registered')
  } catch (error) {
    console.log("Register error:", error.message);
    res.status(500).json({ message: "Server error during registration", error: error.message });
  }
};


export const login=async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(404).json("User not found");

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json("Wrong password");

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET || '67478JJJBMF88',
      { expiresIn: "7d" }
    );

    res.json({ token, user });
    console.log('user logged in')
  } catch (error) {
    console.log("Login error:", error.message);
    res.status(500).json({ message: "Server error during login", error: error.message });
  }
};