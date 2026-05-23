/**
 * JWT + password helpers. Tokens are issued on login/register
 * and stored in httpOnly cookies (see API route handlers).
 */
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";

const JWT_SECRET = process.env.JWT_SECRET;
const COOKIE_NAME = "sl_token";
const TOKEN_MAX_AGE_SEC = 60 * 60 * 24 * 7; // 7 days

export type JwtPayload = {
  sub: string;
  email: string;
  role: "user" | "admin";
};

export function requireJwtSecret(): string {
  if (!JWT_SECRET || JWT_SECRET.length < 16) {
    throw new Error("JWT_SECRET must be set and at least 16 characters");
  }
  return JWT_SECRET;
}

export async function hashPassword(plain: string): Promise<string> {
  return bcrypt.hash(plain, 12);
}

export async function verifyPassword(plain: string, hash: string): Promise<boolean> {
  return bcrypt.compare(plain, hash);
}

export function signToken(payload: JwtPayload): string {
  return jwt.sign(payload, requireJwtSecret(), { expiresIn: TOKEN_MAX_AGE_SEC });
}

export function verifyToken(token: string): JwtPayload | null {
  try {
    return jwt.verify(token, requireJwtSecret()) as JwtPayload;
  } catch {
    return null;
  }
}

export async function getTokenFromCookies(): Promise<string | undefined> {
  return (await cookies()).get(COOKIE_NAME)?.value;
}

export async function getSession(): Promise<JwtPayload | null> {
  const token = await getTokenFromCookies();
  if (!token) return null;
  return verifyToken(token);
}

export { COOKIE_NAME };
