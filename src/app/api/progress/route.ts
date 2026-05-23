import { connectDB } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { progressSchema } from "@/lib/validations";
import { UserProgress } from "@/models/UserProgress";
import { jsonError, jsonOk } from "@/lib/api-response";
import mongoose from "mongoose";

/**
 * Upsert lesson progress (completion, quiz score, bookmark).
 */
export async function POST(req: Request) {
  const session = await getSession();
  if (!session) return jsonError("Unauthorized", 401);

  const body = await req.json();
  const parsed = progressSchema.safeParse(body);
  if (!parsed.success) return jsonError("Invalid body", 400);

  const { lessonId, completed, quizScore, bookmarked } = parsed.data;
  if (!mongoose.isValidObjectId(lessonId)) return jsonError("Invalid lesson", 400);

  await connectDB();

  const update: Record<string, unknown> = {};
  if (typeof completed === "boolean") {
    update.completed = completed;
    if (completed) update.completedAt = new Date();
  }
  if (typeof quizScore === "number") update.quizScore = quizScore;
  if (typeof bookmarked === "boolean") update.bookmarked = bookmarked;

  const doc = await UserProgress.findOneAndUpdate(
    { userId: session.sub, lessonId },
    { $set: update },
    { new: true, upsert: true, setDefaultsOnInsert: true }
  ).lean();

  return jsonOk({
    progress: {
      lessonId,
      completed: doc?.completed ?? false,
      quizScore: doc?.quizScore,
      bookmarked: doc?.bookmarked ?? false,
    },
  });
}
