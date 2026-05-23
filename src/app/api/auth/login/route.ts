import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { verifyPassword, signToken, COOKIE_NAME } from "@/lib/auth";
import { loginSchema } from "@/lib/validations";
import { User } from "@/models/User";
import { jsonError } from "@/lib/api-response";

const TOKEN_MAX_AGE_SEC = 60 * 60 * 24 * 7;

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) return jsonError("Invalid credentials", 400);

    await connectDB();
    const user = await User.findOne({ email: parsed.data.email }).select("+passwordHash");
    if (!user || !(await verifyPassword(parsed.data.password, user.passwordHash))) {
      return jsonError("Invalid email or password", 401);
    }

    const token = signToken({
      sub: user._id.toString(),
      email: user.email,
      role: user.role as "user" | "admin",
    });

    const res = NextResponse.json({
      user: { id: user._id.toString(), email: user.email, name: user.name, role: user.role },
    });
    res.cookies.set(COOKIE_NAME, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: TOKEN_MAX_AGE_SEC,
      path: "/",
    });
    return res;
  } catch (e) {
    console.error(e);
    return jsonError("Login failed", 500);
  }
}
