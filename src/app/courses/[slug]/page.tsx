import Link from "next/link";

export const dynamic = "force-dynamic";
import { notFound } from "next/navigation";
import { connectDB } from "@/lib/db";
import { Course } from "@/models/Course";
import { ModuleModel } from "@/models/Module";
import { Lesson } from "@/models/Lesson";

type Props = { params: Promise<{ slug: string }> };

const NEW_MODULE_SLUGS = new Set([
  "section-lab-annual-report-workflow",
  "section-lab-sector-redflags",
  "section-lab-valuation-mos-portfolio",
]);

export default async function CourseDetailPage({ params }: Props) {
  const { slug } = await params;
  await connectDB();
  const course = await Course.findOne({ slug, published: true }).lean();
  if (!course) notFound();

  const modules = await ModuleModel.find({ courseId: course._id }).sort({ order: 1 }).lean();
  const blocks = await Promise.all(
    modules.map(async (m) => {
      const lessons = await Lesson.find({ moduleId: m._id, published: true }).sort({ order: 1 }).lean();
      return { module: m, lessons };
    })
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <p className="text-xs font-semibold uppercase tracking-wide text-accent">{course.level}</p>
      <h1 className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">{course.title}</h1>
      <p className="mt-4 max-w-3xl text-slate-600 dark:text-slate-400">{course.description}</p>

      <div className="mt-12 space-y-10">
        {blocks.map(({ module: m, lessons }) => (
          <section key={m._id.toString()}>
            <h2 className="flex items-center gap-2 text-lg font-semibold text-slate-900 dark:text-white">
              <span>{m.title}</span>
              {course.slug === "analysis-fundamental-growth" && NEW_MODULE_SLUGS.has(m.slug) ? (
                <span className="rounded-full bg-accent px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
                  New
                </span>
              ) : null}
            </h2>
            <ul className="mt-4 divide-y divide-slate-200 rounded-xl border border-slate-200 dark:divide-slate-800 dark:border-slate-800">
              {lessons.map((l) => (
                <li key={l._id.toString()}>
                  <Link
                    href={`/learn/${course.slug}/${m.slug}/${l.slug}`}
                    className="flex flex-col gap-1 px-4 py-4 transition hover:bg-surface-muted sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div>
                      <p className="font-medium text-slate-900 dark:text-white">{l.title}</p>
                      {l.excerpt ? (
                        <p className="text-sm text-slate-600 dark:text-slate-400">{l.excerpt}</p>
                      ) : null}
                    </div>
                    <span className="text-xs text-slate-500">{l.estimatedMinutes} min</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
