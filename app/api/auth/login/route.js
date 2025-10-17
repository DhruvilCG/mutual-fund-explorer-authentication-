import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { connectDB } from "../../../../lib/mongoose";
import User from "../../../models/User";
import { generateToken } from "../../../../lib/auth";

export async function POST(req) {
  try {
    const { email, password } = await req.json();
    await connectDB();

    const user = await User.findOne({ email });
    if (!user) return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });

    const token = generateToken(user._id);
    return NextResponse.json({ token, user: { id: user._id, name: user.name, email, role: user.role } });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
