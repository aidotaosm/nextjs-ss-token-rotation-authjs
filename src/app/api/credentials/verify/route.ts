import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { email, password } = await req.json().catch(() => ({}));

  if (typeof email !== "string" || typeof password !== "string") {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }

  const STATIC_EMAIL = process.env.STATIC_USER_EMAIL;
  const STATIC_PASSWORD = process.env.STATIC_USER_PASSWORD;

  if (email === STATIC_EMAIL && password === STATIC_PASSWORD) {
    const user = {
      id: "1",
      email: STATIC_EMAIL,
      username: "testuser",
      name: "Test User",
      image: "https://avatars.githubusercontent.com/u/1?v=4",
    };
    return NextResponse.json({ user });
  }

  return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
}