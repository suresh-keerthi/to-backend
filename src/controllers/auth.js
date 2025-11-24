import User from "../models/users.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";


// REGISTER
export async function register(req, res) {
  const { name, email, password } = req.body;

  try {
    const user = await User.create({ name, email, password });
    res.status(201).json({ message: "successfully registered", name: user.name });
  } catch (err) {
    if (err.code === 11000)
      return res.status(400).json({ message: "Email already exists" });

    return res.status(500).json({ message: "server error" });
  }
}

// LOGIN
export async function login(req, res) {
  const { email, password } = req.body;

  const user = await User.findOne({ email }).select("+password"); //

  if (!user) return res.status(401).json({ message: "invalid credentials" });

  const isMatched = await bcrypt.compare(password, user.password);
  if (!isMatched) return res.status(401).json({ message: "invalid credentials" });

  const token = jwt.sign({ _id: user._id }, process.env.SCRET_KEY, {
    expiresIn: "20m",
  });

  res.status(200).json({ name: user.name, token });
}

// GET USER
export async function getUser(req, res) {
    
    const user = req.user;
    return res.status(200).json({ user });
  
}