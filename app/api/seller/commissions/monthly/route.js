import { NextResponse } from "next/server";
import { verifyToken } from "../../../../../lib/auth";

export async function GET(req) {
  try {
    const user = await verifyToken(req);
    if (user.role !== "seller" && user.role !== "admin")
      return NextResponse.json({ error: "Access denied" }, { status: 403 });

    // Example dummy data
    return NextResponse.json({
      sellerId: user._id,
      month: "October",
      total: 2500,
      status: "Available",
    });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 401 });
  }
}
