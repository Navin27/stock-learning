import Link from "next/link";

export const dynamic = "force-dynamic";
import { connectDB } from "@/lib/db";
import { Course } from "@/models/Course";
import { ModuleModel } from "@/models/Module";
import { Lesson } from "@/models/Lesson";

const levelLabel: Record<string, string> = {
  beginner: "Beginner",
  intermediate: "Intermediate",
  advanced: "Advanced",
};

export default async function CoursesPage() {
  await connectDB();
  const courses = await Course.find({ published: true }).sort({ order: 1, level: 1 }).lean();
  const cards = await Promise.all(
    courses.map(async (c) => {
      const modules = await ModuleModel.find({ courseId: c._id }).lean();
      let n = 0;
      for (const m of modules) n += await Lesson.countDocuments({ moduleId: m._id, published: true });
      return { ...c, lessonCount: n };
    })
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Course catalog</h1>
      <p className="mt-2 max-w-2xl text-slate-600 dark:text-slate-400">
        Modules mirror a Varsity-style progression — theory, visuals, examples, and a quiz gate at the end of each
        lesson.
      </p>
      <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((c) => (
          <li key={c._id.toString()}>
            <Link
              href={`/courses/${c.slug}`}
              className="block h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-accent/40 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/50"
            >
              <span className="text-xs font-semibold uppercase tracking-wide text-accent">
                {levelLabel[c.level] ?? c.level}
              </span>
              <h2 className="mt-2 text-lg font-semibold text-slate-900 dark:text-white">{c.title}</h2>
              <p className="mt-2 line-clamp-3 text-sm text-slate-600 dark:text-slate-400">{c.description}</p>
              <p className="mt-4 text-xs text-slate-500">{c.lessonCount} lessons</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
