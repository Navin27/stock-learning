import Link from "next/link";

export const dynamic = "force-dynamic";
import { redirect } from "next/navigation";
import { connectDB } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { Course } from "@/models/Course";
import { ModuleModel } from "@/models/Module";
import { Lesson } from "@/models/Lesson";
import { UserProgress } from "@/models/UserProgress";

/**
 * Dashboard is server-rendered against MongoDB for accurate aggregates
 * (no stale client cache for completion %).
 */
export default async function DashboardPage() {
  const session = await getSession();
  if (!session) redirect("/login");

  await connectDB();

  const publishedCourses = await Course.find({ published: true }).select("_id").lean();
  const courseIds = publishedCourses.map((c) => c._id);
  const modules = await ModuleModel.find({ courseId: { $in: courseIds } }).select("_id").lean();
  const moduleIds = modules.map((m) => m._id);
  const allLessons = await Lesson.find({ moduleId: { $in: moduleIds }, published: true }).sort({ order: 1 }).lean();

  const totalLessons = allLessons.length;
  const progressRows = await UserProgress.find({ userId: session.sub }).lean();
  const byLesson = new Map(progressRows.map((p) => [p.lessonId.toString(), p]));

  const completed = progressRows.filter((p) => p.completed).length;
  const progressPercent = totalLessons === 0 ? 0 : Math.round((completed / totalLessons) * 100);

  const savedLessons = allLessons.filter((l) => byLesson.get(l._id.toString())?.bookmarked);
  const modCache = new Map<string, { slug: string; courseSlug: string }>();
  for (const l of savedLessons) {
    const mid = l.moduleId.toString();
    if (!modCache.has(mid)) {
      const mod = await ModuleModel.findById(l.moduleId).lean();
      const course = mod ? await Course.findById(mod.courseId).lean() : null;
      if (mod && course) modCache.set(mid, { slug: mod.slug, courseSlug: course.slug });
    }
  }

  const recentScores = progressRows
    .filter((p) => p.quizScore != null)
    .sort((a, b) => (b.updatedAt?.getTime() ?? 0) - (a.updatedAt?.getTime() ?? 0))
    .slice(0, 6);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Your dashboard</h1>
      <p className="mt-2 text-slate-600 dark:text-slate-400">
        Track completion, quiz performance, and saved lessons across the catalog.
      </p>

      <div className="mt-10 grid gap-6 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/40">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Progress</p>
          <p className="mt-2 text-3xl font-bold text-accent">{progressPercent}%</p>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            {completed} / {totalLessons} lessons completed
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/40">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Quiz scores</p>
          <p className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">
            {recentScores[0]?.quizScore != null ? `${recentScores[0].quizScore}%` : "—"}
          </p>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">Latest attempt</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/40">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Saved</p>
          <p className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">{savedLessons.length}</p>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">Bookmarked lessons</p>
        </div>
      </div>

      <div className="mt-12 grid gap-10 lg:grid-cols-2">
        <section>
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Saved lessons</h2>
          <ul className="mt-4 space-y-2">
            {savedLessons.length === 0 ? (
              <li className="text-sm text-slate-500">No bookmarks yet.</li>
            ) : (
              savedLessons.map((l) => {
                const m = modCache.get(l.moduleId.toString());
                const href = m ? `/learn/${m.courseSlug}/${m.slug}/${l.slug}` : "/courses";
                return (
                  <li key={l._id.toString()}>
                    <Link href={href} className="text-sm font-medium text-accent hover:underline">
                      {l.title}
                    </Link>
                  </li>
                );
              })
            )}
          </ul>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Recent quiz results</h2>
          <ul className="mt-4 space-y-2">
            {recentScores.length === 0 ? (
              <li className="text-sm text-slate-500">Complete a lesson quiz to populate this list.</li>
            ) : (
              recentScores.map((r) => (
                <li key={r._id.toString()} className="flex justify-between text-sm text-slate-700 dark:text-slate-300">
                  <span className="truncate">Lesson {r.lessonId.toString().slice(-6)}</span>
                  <span className="font-mono text-accent">{r.quizScore}%</span>
                </li>
              ))
            )}
          </ul>
        </section>
      </div>

      <div className="mt-12">
        <Link
          href="/courses"
          className="inline-flex rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-semibold dark:border-slate-600"
        >
          Continue learning
        </Link>
      </div>
    </div>
  );
}
