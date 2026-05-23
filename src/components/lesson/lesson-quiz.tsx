"use client";

import { useMemo, useState } from "react";

type Q = { id: string; prompt: string; options: string[]; correctIndex: number };

export function LessonQuiz({
  lessonId,
  questions,
  initialScore,
  onSubmitted,
}: {
  lessonId: string;
  questions: Q[];
  initialScore?: number;
  onSubmitted?: (score: number) => void;
}) {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(Boolean(initialScore != null));
  const [savedScore, setSavedScore] = useState<number | undefined>(initialScore);

  const score = useMemo(() => {
    if (!questions.length) return 0;
    let correct = 0;
    for (const q of questions) {
      if (answers[q.id] === q.correctIndex) correct += 1;
    }
    return Math.round((correct / questions.length) * 100);
  }, [answers, questions]);

  async function submit() {
    setSubmitted(true);
    setSavedScore(score);
    await fetch("/api/progress", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ lessonId, quizScore: score, completed: score >= 60 }),
    });
    onSubmitted?.(score);
  }

  if (!questions.length) return null;

  return (
    <section className="mt-12 rounded-2xl border border-slate-200 bg-surface-muted/50 p-6 dark:border-slate-800">
      <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Lesson quiz</h3>
      <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
        Score 60% or higher to mark the lesson complete. You can retry anytime.
      </p>
      <ul className="mt-6 space-y-6">
        {questions.map((q, idx) => (
          <li key={q.id}>
            <p className="text-sm font-medium text-slate-800 dark:text-slate-100">
              {idx + 1}. {q.prompt}
            </p>
            <div className="mt-2 space-y-2">
              {q.options.map((opt, i) => {
                const picked = answers[q.id] === i;
                const show = submitted;
                const isCorrect = i === q.correctIndex;
                return (
                  <label
                    key={opt}
                    className={`flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm transition ${
                      show && isCorrect
                        ? "border-profit/60 bg-profit/10"
                        : show && picked && !isCorrect
                          ? "border-loss/60 bg-loss/10"
                          : picked
                            ? "border-accent bg-accent/10"
                            : "border-slate-200 dark:border-slate-700"
                    }`}
                  >
                    <input
                      type="radio"
                      name={q.id}
                      className="accent-accent"
                      checked={picked}
                      disabled={submitted}
                      onChange={() => setAnswers((a) => ({ ...a, [q.id]: i }))}
                    />
                    <span>{opt}</span>
                  </label>
                );
              })}
            </div>
          </li>
        ))}
      </ul>
      {!submitted ? (
        <button
          type="button"
          onClick={submit}
          className="mt-8 rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-white hover:bg-accent-dim"
        >
          Submit answers
        </button>
      ) : (
        <p className="mt-8 text-sm font-medium text-slate-800 dark:text-slate-100">
          Your score: <span className="text-accent">{savedScore ?? score}%</span>
        </p>
      )}
    </section>
  );
}
