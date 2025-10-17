import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { connectDB } from "../../../../lib/mongoose";
import User from "../../../models/User";
import { generateToken } from "../../../../lib/auth";

export async function POST(req) {
  try {
    const { name, email, password, role } = await req.json();

    // Validate all fields
    if (!name || !email || !password || !role) {
      return NextResponse.json(
        { error: "All fields are required including role" },
        { status: 400 }
      );
    }

    await connectDB();

    const existing = await User.findOne({ email });
    if (existing)
      return NextResponse.json({ error: "User already exists" }, { status: 400 });

    const validRoles = ["user", "seller", "admin", "company"];
    if (!validRoles.includes(role)) {
      return NextResponse.json({ error: "Invalid role selected" }, { status: 400 });
    }

    const hash = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hash, role });

    const token = generateToken(user._id);

    return NextResponse.json({
      message: "User registered successfully",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err) {
    console.error("Registration error:", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
