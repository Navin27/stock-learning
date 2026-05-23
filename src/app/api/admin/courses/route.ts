import { connectDB } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { Course } from "@/models/Course";
import { jsonError, jsonOk } from "@/lib/api-response";
import { z } from "zod";

const createSchema = z.object({
  title: z.string().min(1),
  slug: z.string().min(1).regex(/^[a-z0-9-]+$/),
  level: z.enum(["beginner", "intermediate", "advanced"]),
  description: z.string().optional(),
  order: z.number().optional(),
  published: z.boolean().optional(),
});

async function requireAdmin() {
  const session = await getSession();
  if (!session) return null;
  if (session.role !== "admin") return null;
  return session;
}

export async function GET() {
  if (!(await requireAdmin())) return jsonError("Forbidden", 403);
  await connectDB();
  const courses = await Course.find().sort({ order: 1 }).lean();
  return jsonOk({
    courses: courses.map((c) => ({
      id: c._id.toString(),
      title: c.title,
      slug: c.slug,
      level: c.level,
      published: c.published,
      order: c.order,
    })),
  });
}

export async function POST(req: Request) {
  if (!(await requireAdmin())) return jsonError("Forbidden", 403);
  const body = await req.json();
  const parsed = createSchema.safeParse(body);
  if (!parsed.success) return jsonError("Invalid body", 400);

  await connectDB();
  try {
    const c = await Course.create(parsed.data);
    return jsonOk({ course: { id: c._id.toString(), slug: c.slug } });
  } catch {
    return jsonError("Slug may already exist", 409);
  }
}
