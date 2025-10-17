// lib/auth.js
import jwt from "jsonwebtoken";
import { connectDB } from "./mongoose";
import User from "../app/models/User";

const JWT_SECRET = process.env.JWT_SECRET;

export function generateToken(id) {
  return jwt.sign({ id }, JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN });
}

export async function verifyToken(req) {
  const authHeader = req.headers.get("authorization");
  if (!authHeader || !authHeader.startsWith("Bearer "))
    throw new Error("No token provided");

  const token = authHeader.split(" ")[1];
  const decoded = jwt.verify(token, JWT_SECRET);

  await connectDB();
  const user = await User.findById(decoded.id).select("-password");
  if (!user) throw new Error("User not found");

  return user;
}
