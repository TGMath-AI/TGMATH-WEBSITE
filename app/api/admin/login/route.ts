import { NextResponse } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  createAdminSessionToken,
  verifyAdminCredentials,
} from "@/lib/admin-auth";

export async function POST(request: Request) {
  let body: { username?: string; password?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const inputUser = (body.username || "").trim();
  const inputPass = body.password || "";

  if (!inputUser || !inputPass) {
    return NextResponse.json(
      { error: "Username and password are required." },
      { status: 400 }
    );
  }

  const result = await verifyAdminCredentials(inputUser, inputPass);
  if (!result.ok) {
    if (result.reason === "unconfigured") {
      return NextResponse.json(
        { error: "Database is not configured." },
        { status: 503 }
      );
    }
    return NextResponse.json(
      { error: "Invalid admin credentials." },
      { status: 401 }
    );
  }

  const token = createAdminSessionToken(result.username);
  if (!token) {
    return NextResponse.json(
      { error: "Admin session secret is not configured." },
      { status: 503 }
    );
  }

  const response = NextResponse.json({ ok: true });
  response.cookies.set(ADMIN_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24,
  });

  return response;
}
