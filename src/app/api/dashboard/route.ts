import { connectDB } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { UserProgress } from "@/models/UserProgress";
import { Lesson } from "@/models/Lesson";
import { ModuleModel } from "@/models/Module";
import { Course } from "@/models/Course";
import { jsonError, jsonOk } from "@/lib/api-response";

/**
 * Aggregated learner stats for dashboard widgets.
 */
export async function GET() {
  const session = await getSession();
  if (!session) return jsonError("Unauthorized", 401);

  await connectDB();

  const publishedCourses = await Course.find({ published: true }).select("_id").lean();
  const courseIds = publishedCourses.map((c) => c._id);

  const modules = await ModuleModel.find({ courseId: { $in: courseIds } }).select("_id").lean();
  const moduleIds = modules.map((m) => m._id);

  const allLessons = await Lesson.find({
    moduleId: { $in: moduleIds },
    published: true,
  })
    .select("_id title slug moduleId excerpt estimatedMinutes")
    .lean();

  const totalLessons = allLessons.length;

  const progressRows = await UserProgress.find({ userId: session.sub }).lean();
  const byLesson = new Map(progressRows.map((p) => [p.lessonId.toString(), p]));

  const completed = progressRows.filter((p) => p.completed).length;
  const bookmarked = allLessons
    .filter((l) => byLesson.get(l._id.toString())?.bookmarked)
    .map((l) => ({
      lessonId: l._id.toString(),
      title: l.title,
      slug: l.slug,
    }));

  const recentScores = progressRows
    .filter((p) => p.quizScore != null)
    .sort((a, b) => (b.updatedAt?.getTime() ?? 0) - (a.updatedAt?.getTime() ?? 0))
    .slice(0, 5)
    .map((p) => ({ lessonId: p.lessonId.toString(), score: p.quizScore }));

  const progressPercent =
    totalLessons === 0 ? 0 : Math.round((completed / totalLessons) * 100);

  return jsonOk({
    stats: {
      totalLessons,
      completedLessons: completed,
      progressPercent,
      savedCount: bookmarked.length,
    },
    bookmarked,
    recentQuizScores: recentScores,
  });
}
