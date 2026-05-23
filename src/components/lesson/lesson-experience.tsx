"use client";

import { useState } from "react";
import Link from "next/link";
import { LessonMarkdown } from "@/components/lesson/lesson-markdown";
import { LessonChart } from "@/components/lesson/lesson-chart";
import { LessonQuiz } from "@/components/lesson/lesson-quiz";

type Series = { name: string; points: { label: string; value: number }[]; color?: string };
type Q = { id: string; prompt: string; options: string[]; correctIndex: number };

export type LessonNavLink = { href: string; title: string };

export function LessonExperience({
  lessonId,
  title,
  contentMd,
  chartSeries,
  examples,
  quizQuestions,
  initial,
  prevLesson,
  nextLesson,
  lessonPosition,
}: {
  lessonId: string;
  title: string;
  contentMd: string;
  chartSeries: Series[];
  examples: string[];
  quizQuestions: Q[];
  initial?: { completed?: boolean; quizScore?: number; bookmarked?: boolean };
  prevLesson: LessonNavLink | null;
  nextLesson: LessonNavLink | null;
  lessonPosition: string | null;
}) {
  const [bookmarked, setBookmarked] = useState(Boolean(initial?.bookmarked));

  async function toggleBookmark() {
    const next = !bookmarked;
    setBookmarked(next);
    await fetch("/api/progress", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ lessonId, bookmarked: next }),
    });
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">{title}</h1>
        <button
          type="button"
          onClick={toggleBookmark}
          className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium dark:border-slate-700"
        >
          {bookmarked ? "Saved" : "Save lesson"}
        </button>
      </div>

      <div className="mt-8">
        <LessonMarkdown source={contentMd} />
      </div>

      {chartSeries.length > 0 && (
        <div className="mt-10">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">Visual</h2>
          <div className="mt-3">
            <LessonChart series={chartSeries} />
          </div>
        </div>
      )}

      {examples.length > 0 && (
        <div className="mt-10 rounded-xl border border-slate-200 bg-surface-muted/40 p-5 dark:border-slate-800">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">Examples</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-700 dark:text-slate-300">
            {examples.map((ex) => (
              <li key={ex.slice(0, 40)}>{ex}</li>
            ))}
          </ul>
        </div>
      )}

      <LessonQuiz
        lessonId={lessonId}
        questions={quizQuestions}
        initialScore={initial?.quizScore}
        onSubmitted={() => {}}
      />

      <nav
        aria-label="Lesson navigation"
        className="mt-12 flex flex-col gap-4 border-t border-slate-200 pt-8 dark:border-slate-800 sm:flex-row sm:items-center sm:justify-between"
      >
        <div className="order-2 sm:order-1">
          {prevLesson ? (
            <Link
              href={prevLesson.href}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-medium text-slate-800 transition hover:border-accent/50 hover:bg-surface-muted dark:border-slate-700 dark:text-slate-100 dark:hover:border-accent/40"
            >
              <span aria-hidden className="text-slate-400">
                ←
              </span>
              <span>
                <span className="block text-xs font-normal text-slate-500 dark:text-slate-400">Previous</span>
                <span className="line-clamp-1">{prevLesson.title}</span>
              </span>
            </Link>
          ) : (
            <span className="inline-flex rounded-xl border border-dashed border-slate-200 px-4 py-3 text-sm text-slate-400 dark:border-slate-700">
              First lesson
            </span>
          )}
        </div>
        {lessonPosition ? (
          <p className="order-1 text-center text-xs text-slate-500 dark:text-slate-400 sm:order-2">{lessonPosition}</p>
        ) : null}
        <div className="order-3 flex justify-end sm:order-3">
          {nextLesson ? (
            <Link
              href={nextLesson.href}
              className="inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-accent-dim"
            >
              <span>
                <span className="block text-xs font-normal text-white/80">Next</span>
                <span className="line-clamp-1">{nextLesson.title}</span>
              </span>
              <span aria-hidden className="text-white/90">
                →
              </span>
            </Link>
          ) : (
            <Link
              href="/courses"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-medium text-slate-800 dark:border-slate-600 dark:text-slate-100"
            >
              Back to courses
            </Link>
          )}
        </div>
      </nav>
    </div>
  );
}
