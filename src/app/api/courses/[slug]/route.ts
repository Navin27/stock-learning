import { connectDB } from "@/lib/db";
import { Course } from "@/models/Course";
import { ModuleModel } from "@/models/Module";
import { Lesson } from "@/models/Lesson";
import { jsonError, jsonOk } from "@/lib/api-response";

type Params = { params: Promise<{ slug: string }> };

export async function GET(_req: Request, context: Params) {
  const { slug } = await context.params;
  await connectDB();

  const course = await Course.findOne({ slug, published: true }).lean();
  if (!course) return jsonError("Course not found", 404);

  const modules = await ModuleModel.find({ courseId: course._id }).sort({ order: 1 }).lean();
  const modulesWithLessons = await Promise.all(
    modules.map(async (m) => {
      const lessons = await Lesson.find({ moduleId: m._id, published: true })
        .sort({ order: 1 })
        .select("title slug excerpt order estimatedMinutes")
        .lean();
      return {
        id: m._id.toString(),
        title: m.title,
        slug: m.slug,
        lessons: lessons.map((l) => ({
          id: l._id.toString(),
          title: l.title,
          slug: l.slug,
          excerpt: l.excerpt,
          order: l.order,
          estimatedMinutes: l.estimatedMinutes,
        })),
      };
    })
  );

  return jsonOk({
    course: {
      id: course._id.toString(),
      title: course.title,
      slug: course.slug,
      level: course.level,
      description: course.description,
    },
    modules: modulesWithLessons,
  });
}
