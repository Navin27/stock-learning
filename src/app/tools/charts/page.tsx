import { LessonChart } from "@/components/lesson/lesson-chart";

export default function ChartsToolPage() {
  const demo = [
    {
      name: "Demo close",
      points: [
        { label: "Mon", value: 100 },
        { label: "Tue", value: 102 },
        { label: "Wed", value: 99 },
        { label: "Thu", value: 104 },
        { label: "Fri", value: 103 },
      ],
    },
  ];
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Chart viewer</h1>
      <p className="mt-2 text-slate-600 dark:text-slate-400">
        Reuses the lesson SVG renderer until you mount Lightweight Charts or a TradingView widget.
      </p>
      <div className="mt-8">
        <LessonChart series={demo} />
      </div>
    </div>
  );
}
