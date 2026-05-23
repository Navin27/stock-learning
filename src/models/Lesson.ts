import mongoose, { Schema, type InferSchemaType, type Model, type Types } from "mongoose";

/**
 * Lesson content is stored as markdown string for flexibility.
 * chartSeries: optional OHLC-style or line data for client-side charts.
 */
const LessonSchema = new Schema(
  {
    moduleId: { type: Schema.Types.ObjectId, ref: "Module", required: true, index: true },
    title: { type: String, required: true },
    slug: { type: String, required: true },
    excerpt: { type: String, default: "" },
    contentMd: { type: String, required: true },
    chartSeries: {
      type: [
        {
          _id: false,
          name: String,
          color: { type: String, required: false },
          points: [{ _id: false, label: String, value: Number }],
        },
      ],
      default: [],
    },
    examples: [{ type: String }],
    quiz: {
      questions: [
        {
          id: String,
          prompt: String,
          options: [String],
          correctIndex: Number,
        },
      ],
    },
    order: { type: Number, default: 0 },
    estimatedMinutes: { type: Number, default: 10 },
    published: { type: Boolean, default: true },
  },
  { timestamps: true }
);

LessonSchema.index({ moduleId: 1, slug: 1 }, { unique: true });

export type LessonDoc = InferSchemaType<typeof LessonSchema> & {
  _id: Types.ObjectId;
  moduleId: Types.ObjectId;
};

export const Lesson: Model<LessonDoc> =
  mongoose.models.Lesson ?? mongoose.model<LessonDoc>("Lesson", LessonSchema);
