"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export function LessonMarkdown({ source }: { source: string }) {
  return (
    <article className="prose prose-slate max-w-none dark:prose-invert prose-headings:scroll-mt-24 prose-a:text-accent prose-table:text-sm prose-th:border prose-td:border prose-th:px-2 prose-td:px-2 prose-th:bg-slate-100 dark:prose-th:bg-slate-800/80 prose-img:mx-auto prose-img:max-w-full prose-img:rounded-xl prose-img:border prose-img:border-slate-200 dark:prose-img:border-slate-700">
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{source}</ReactMarkdown>
    </article>
  );
}
