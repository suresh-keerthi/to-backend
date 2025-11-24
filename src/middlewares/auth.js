import jwt from "jsonwebtoken";
import User from "../models/users.js";



export async function proctect(req, res, next) {

  const authHeader = req.headers.authorization;
  const token = authHeader?.startsWith("Bearer ") ? authHeader.split(" ")[1] : null;

  if (!token) return res.status(401).json({ message: "not authenticated" });

  try {
    
    const payload = jwt.verify(token, process.env.SCRET_KEY);
    const user = await User.findById(payload._id, { password: 0 });
    req.user = user;
    next();
  } catch (err) {

    if (err.name === "TokenExpiredError")
      return res.status(401).json({ message: "token expired" });

    if (err.name === "JsonWebTokenError")
      return res.status(401).json({ message: "token error" });

    return res.status(401).json({ message: "not authenticated" });
  }
}