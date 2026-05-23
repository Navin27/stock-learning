export type CourseLevel = "beginner" | "intermediate" | "advanced";

export type QuizQuestion = {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
};

export type LessonQuiz = {
  questions: QuizQuestion[];
};

export type ChartPoint = { label: string; value: number };
