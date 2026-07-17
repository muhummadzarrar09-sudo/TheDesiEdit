import { NextRequest, NextResponse } from "next/server";
import { localDB } from "@/lib/supabase";

export async function GET(request: NextRequest, { params }: { params: { all: string[] } }) {
  const action = params.all?.[0];

  if (action === "session" || action === "me") {
    // Return mock or server session info
    const user = localDB.getUserById("22222222-2222-2222-2222-222222222202");
    return NextResponse.json({ authenticated: true, user });
  }

  return NextResponse.json({ error: "Unknown auth endpoint" }, { status: 404 });
}

export async function POST(request: NextRequest, { params }: { params: { all: string[] } }) {
  const action = params.all?.[0];

  if (action === "login" || action === "callback") {
    try {
      const body = await request.json();
      const { email, provider, username } = body;
      const existingUser =
        localDB.getUserByUsername(username || email?.split("@")[0]) ||
        localDB.getUserById("22222222-2222-2222-2222-222222222202");

      return NextResponse.json({
        success: true,
        user: existingUser,
        provider: provider || "email",
        token: `mock-jwt-token-${Date.now()}`,
      });
    } catch {
      return NextResponse.json({ error: "Invalid login payload" }, { status: 400 });
    }
  }

  if (action === "logout") {
    return NextResponse.json({ success: true, message: "Logged out successfully" });
  }

  return NextResponse.json({ error: "Unknown auth action" }, { status: 404 });
}
