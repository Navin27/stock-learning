import Link from "next/link";
import { notFound } from "next/navigation";
import { findLessonByPath } from "@/lib/lesson-resolve";
import { findAdjacentInSequence, getLessonSequence, lessonHref } from "@/lib/lesson-navigation";
import { getSession } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { UserProgress } from "@/models/UserProgress";
import { LessonExperience } from "@/components/lesson/lesson-experience";
import { toPlainChartSeries } from "@/lib/serialize-chart-series";

export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ courseSlug: string; moduleSlug: string; lessonSlug: string }>;
};

export default async function LessonPage({ params }: Props) {
  const { courseSlug, moduleSlug, lessonSlug } = await params;
  const resolved = await findLessonByPath(courseSlug, moduleSlug, lessonSlug);
  if (!resolved) notFound();

  const { course, module: mod, lesson } = resolved;
  const session = await getSession();

  let initial: { completed?: boolean; quizScore?: number; bookmarked?: boolean } | undefined;
  if (session) {
    await connectDB();
    const p = await UserProgress.findOne({
      userId: session.sub,
      lessonId: lesson._id,
    }).lean();
    if (p) {
      initial = {
        completed: Boolean(p.completed),
        quizScore: p.quizScore ?? undefined,
        bookmarked: Boolean(p.bookmarked),
      };
    }
  }

  const raw = lesson.quiz?.questions ?? [];
  const quizQuestions = raw.map((q, i) => ({
    id: (q.id as string) || `q-${i}`,
    prompt: String(q.prompt ?? ""),
    options: (q.options as string[]) ?? [],
    correctIndex: Number(q.correctIndex ?? 0),
  }));

  const sequence = await getLessonSequence(course.slug);
  const { prev, next, index, total } = findAdjacentInSequence(sequence, mod.slug, lesson.slug);
  const lessonPosition = total > 0 ? `Lesson ${index} of ${total}` : null;
  const prevLesson = prev ? { href: lessonHref(prev), title: prev.title } : null;
  const nextLesson = next ? { href: lessonHref(next), title: next.title } : null;

  return (
    <div>
      <div className="border-b border-slate-200 bg-surface-muted/30 dark:border-slate-800">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-2 px-4 py-3 text-xs text-slate-600 dark:text-slate-400 sm:px-6">
          <Link href="/courses" className="hover:text-accent">
            Courses
          </Link>
          <span>/</span>
          <Link href={`/courses/${course.slug}`} className="hover:text-accent">
            {course.title}
          </Link>
          <span>/</span>
          <span className="text-slate-900 dark:text-slate-200">{mod.title}</span>
        </div>
      </div>
      <LessonExperience
        lessonId={lesson._id.toString()}
        title={lesson.title}
        contentMd={lesson.contentMd}
        chartSeries={toPlainChartSeries(lesson.chartSeries)}
        examples={lesson.examples ?? []}
        quizQuestions={quizQuestions}
        initial={initial}
        prevLesson={prevLesson}
        nextLesson={nextLesson}
        lessonPosition={lessonPosition}
      />
    </div>
  );
}
