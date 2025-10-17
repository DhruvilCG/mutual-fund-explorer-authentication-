// app/api/admin/users/route.js
import { NextResponse } from "next/server";
import { connectDB } from "../../../../lib/mongoose"; // your MongoDB connection
import User from "../../../models/User"; // make sure this path is correct

// GET: Get all users
export async function GET(req) {
  try {
    await connectDB(); // connect to MongoDB
    const users = await User.find().select("-password"); // exclude passwords
    return NextResponse.json({ success: true, users });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

// POST: Create a new user (optional)
export async function POST(req) {
  try {
    await connectDB();
    const data = await req.json(); // get JSON from request body
    const user = await User.create(data);
    return NextResponse.json({ success: true, user });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
