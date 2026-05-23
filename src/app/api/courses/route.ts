import { connectDB } from "@/lib/db";

export const dynamic = "force-dynamic";
import { Course } from "@/models/Course";
import { ModuleModel } from "@/models/Module";
import { Lesson } from "@/models/Lesson";
import { jsonOk } from "@/lib/api-response";

/** Public catalog: courses with module + lesson counts. */
export async function GET() {
  await connectDB();
  const courses = await Course.find({ published: true }).sort({ order: 1, level: 1 }).lean();

  const out = await Promise.all(
    courses.map(async (c) => {
      const modules = await ModuleModel.find({ courseId: c._id }).sort({ order: 1 }).lean();
      let lessonCount = 0;
      for (const m of modules) {
        lessonCount += await Lesson.countDocuments({ moduleId: m._id, published: true });
      }
      return {
        id: c._id.toString(),
        title: c.title,
        slug: c.slug,
        level: c.level,
        description: c.description,
        lessonCount,
        moduleCount: modules.length,
      };
    })
  );

  return jsonOk({ courses: out });
}
