import { connectDB } from "@/lib/db";
import { Course } from "@/models/Course";
import { ModuleModel } from "@/models/Module";
import { Lesson } from "@/models/Lesson";

/** Flat lesson order for a course: modules by `order`, then lessons by `order`. */
export type SequencedLesson = {
  courseSlug: string;
  moduleSlug: string;
  lessonSlug: string;
  title: string;
};

export async function getLessonSequence(courseSlug: string): Promise<SequencedLesson[]> {
  await connectDB();
  const course = await Course.findOne({ slug: courseSlug, published: true }).lean();
  if (!course) return [];

  const modules = await ModuleModel.find({ courseId: course._id }).sort({ order: 1, title: 1 }).lean();
  const out: SequencedLesson[] = [];

  for (const m of modules) {
    const lessons = await Lesson.find({ moduleId: m._id, published: true }).sort({ order: 1, title: 1 }).lean();
    for (const l of lessons) {
      out.push({
        courseSlug: course.slug,
        moduleSlug: m.slug,
        lessonSlug: l.slug,
        title: l.title,
      });
    }
  }
  return out;
}

export function findAdjacentInSequence(
  sequence: SequencedLesson[],
  moduleSlug: string,
  lessonSlug: string
): { prev: SequencedLesson | null; next: SequencedLesson | null; index: number; total: number } {
  const i = sequence.findIndex((x) => x.moduleSlug === moduleSlug && x.lessonSlug === lessonSlug);
  const total = sequence.length;
  if (i === -1) return { prev: null, next: null, index: 0, total };
  return {
    prev: i > 0 ? sequence[i - 1]! : null,
    next: i < total - 1 ? sequence[i + 1]! : null,
    index: i + 1,
    total,
  };
}

export function lessonHref(s: SequencedLesson): string {
  return `/learn/${s.courseSlug}/${s.moduleSlug}/${s.lessonSlug}`;
}
