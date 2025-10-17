import { NextResponse } from "next/server";
import { verifyToken } from "../../../../lib/auth";

export async function GET(req) {
  try {
    const user = await verifyToken(req);
    return NextResponse.json(user);
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 401 });
  }
}
