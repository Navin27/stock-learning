import { connectDB } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { Lesson } from "@/models/Lesson";
import { ModuleModel } from "@/models/Module";
import { Course } from "@/models/Course";
import { UserProgress } from "@/models/UserProgress";
import { jsonError, jsonOk } from "@/lib/api-response";
import { toPlainChartSeries } from "@/lib/serialize-chart-series";
import mongoose from "mongoose";

type Params = { params: Promise<{ lessonId: string }> };

export async function GET(_req: Request, context: Params) {
  const { lessonId } = await context.params;
  if (!mongoose.isValidObjectId(lessonId)) return jsonError("Invalid lesson", 400);

  await connectDB();
  const lesson = await Lesson.findOne({ _id: lessonId, published: true }).lean();
  if (!lesson) return jsonError("Lesson not found", 404);

  const mod = await ModuleModel.findById(lesson.moduleId).lean();
  if (!mod) return jsonError("Module not found", 404);
  const course = await Course.findById(mod.courseId).lean();
  if (!course || !course.published) return jsonError("Course not found", 404);

  let progress: {
    completed: boolean;
    quizScore?: number;
    bookmarked: boolean;
  } | null = null;

  const session = await getSession();
  if (session) {
    const p = await UserProgress.findOne({
      userId: session.sub,
      lessonId: lesson._id,
    }).lean();
    if (p) {
      progress = {
        completed: Boolean(p.completed),
        quizScore: p.quizScore ?? undefined,
        bookmarked: Boolean(p.bookmarked),
      };
    }
  }

  return jsonOk({
    course: { slug: course.slug, title: course.title, level: course.level },
    module: { slug: mod.slug, title: mod.title },
    lesson: {
      id: lesson._id.toString(),
      title: lesson.title,
      slug: lesson.slug,
      excerpt: lesson.excerpt,
      contentMd: lesson.contentMd,
      chartSeries: toPlainChartSeries(lesson.chartSeries),
      examples: lesson.examples ?? [],
      quiz: lesson.quiz,
      estimatedMinutes: lesson.estimatedMinutes,
    },
    progress,
  });
}
