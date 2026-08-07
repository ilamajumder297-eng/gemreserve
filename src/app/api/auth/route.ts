import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { query } from "@/src/lib/db";

const comparePassword = async (password: string, hash: string | null) => {
  if (!hash) return false;
  if (hash.startsWith("$2a$") || hash.startsWith("$2b$") || hash.startsWith("$2y$")) {
    return bcrypt.compare(password, hash);
  }
  return password === hash;
};

export async function POST(request: Request) {
  const { role, email, password } = await request.json();

  if (!role || !email || !password) {
    return NextResponse.json({ error: "Missing credentials" }, { status: 400 });
  }

  const userTable = role === "admin" ? "admins" : "investors";
  const allowedTables = ["admins", "investors"];
  if (!allowedTables.includes(userTable)) {
    return NextResponse.json({ error: "Invalid role" }, { status: 400 });
  }

  try {
    const rows = await query<any>(
      `SELECT id, email, name, password_hash FROM ${userTable} WHERE email = ? LIMIT 1`,
      [email]
    );

    if (!rows || rows.length === 0) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
    }

    const user = rows[0];
    const passwordValue = user.password_hash || null;
    const isValid = await comparePassword(password, passwordValue);

    if (!isValid) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
    }

    return NextResponse.json({
      id: user.id,
      email: user.email,
      name: user.name,
      role,
    });
  } catch (error) {
    console.error("Auth error", error);
    return NextResponse.json({ error: "Authentication failed" }, { status: 500 });
  }
}
