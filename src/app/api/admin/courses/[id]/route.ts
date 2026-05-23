import { connectDB } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { Course } from "@/models/Course";
import { jsonError, jsonOk } from "@/lib/api-response";
import { z } from "zod";
import mongoose from "mongoose";

const patchSchema = z.object({
  title: z.string().min(1).optional(),
  description: z.string().optional(),
  order: z.number().optional(),
  published: z.boolean().optional(),
});

async function requireAdmin() {
  const session = await getSession();
  if (!session || session.role !== "admin") return null;
  return session;
}

type Params = { params: Promise<{ id: string }> };

export async function PATCH(req: Request, context: Params) {
  if (!(await requireAdmin())) return jsonError("Forbidden", 403);
  const { id } = await context.params;
  if (!mongoose.isValidObjectId(id)) return jsonError("Invalid id", 400);

  const body = await req.json();
  const parsed = patchSchema.safeParse(body);
  if (!parsed.success) return jsonError("Invalid body", 400);

  await connectDB();
  const updated = await Course.findByIdAndUpdate(id, { $set: parsed.data }, { new: true }).lean();
  if (!updated) return jsonError("Not found", 404);
  return jsonOk({ ok: true });
}
