import { connectDB } from "@/lib/db";
import { Course } from "@/models/Course";
import { ModuleModel } from "@/models/Module";
import { Lesson } from "@/models/Lesson";

export async function findLessonByPath(
  courseSlug: string,
  moduleSlug: string,
  lessonSlug: string
) {
  await connectDB();
  const course = await Course.findOne({ slug: courseSlug, published: true }).lean();
  if (!course) return null;
  const mod = await ModuleModel.findOne({ courseId: course._id, slug: moduleSlug }).lean();
  if (!mod) return null;
  const lesson = await Lesson.findOne({
    moduleId: mod._id,
    slug: lessonSlug,
    published: true,
  }).lean();
  if (!lesson) return null;
  return { course, module: mod, lesson };
}
