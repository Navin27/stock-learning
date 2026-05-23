import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { hashPassword, signToken, COOKIE_NAME } from "@/lib/auth";
import { registerSchema } from "@/lib/validations";
import { User } from "@/models/User";
import { jsonError } from "@/lib/api-response";

const TOKEN_MAX_AGE_SEC = 60 * 60 * 24 * 7;

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = registerSchema.safeParse(body);
    if (!parsed.success) {
      const msg = Object.values(parsed.error.flatten().fieldErrors)
        .flat()
        .filter(Boolean)[0] as string | undefined;
      return jsonError(msg ?? "Invalid input", 400);
    }
    const { email, password, name } = parsed.data;

    await connectDB();
    const exists = await User.findOne({ email });
    if (exists) return jsonError("Email already registered", 409);

    const passwordHash = await hashPassword(password);
    const user = await User.create({ email, passwordHash, name, role: "user" });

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
    return jsonError("Registration failed", 500);
  }
}
